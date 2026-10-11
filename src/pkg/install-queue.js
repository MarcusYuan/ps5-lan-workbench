'use strict';

const crypto = require('node:crypto');
const { request } = require('../ps5/manager-client');

function ownJob(queue, id, owner) {
  const job = queue?.jobs?.find(entry => entry.id === id);
  if (!job || job.source_id !== owner.slice(0, 16))
    throw Object.assign(new Error('Installation queue job no longer matches this source'), { code: 'RESULT_UNCONFIRMED' });
  return job;
}

async function run(selected, target, { signal, onUpdate }, transfer) {
  const owner = crypto.randomBytes(32).toString('hex');
  const details = selected.details;
  let id;
  let heartbeat;
  let heartbeatBusy = false;
  let heartbeatError;
  let cancelConfirmed = false;
  const post = (route, body, options = {}) => request(target, `/api/queue${route}`, {
    method: 'POST', body, ...options,
  }).then(reply => {
    if (reply?.success !== true) throw new Error(reply?.error || 'Queue request rejected');
    return reply;
  });
  const cancel = async () => {
    if (cancelConfirmed) return;
    await post('/cancel', { id }, { timeout: 5000 });
    cancelConfirmed = true;
  };
  const checkAbort = () => {
    if (signal?.aborted) throw Object.assign(new Error('Canceled'), { code: 'TASK_CANCELED' });
    if (heartbeatError) throw heartbeatError;
  };
  try {
    checkAbort();
    const reply = await post('', { jobs: [{ owner, file_key: crypto.randomBytes(16).toString('hex'),
      title_name: details.title_name, title_id: details.title_id, content_id: details.content_id || '',
      kind: details.pkg_type, version: details.app_version, total_bytes: selected.size }] });
    if (reply.ids?.length !== 1 || !Number.isSafeInteger(reply.ids[0]) || reply.ids[0] <= 0)
      throw Object.assign(new Error('Invalid queue admission reply'), { code: 'RESULT_UNCONFIRMED' });
    id = reply.ids[0];
    heartbeat = setInterval(async () => {
      if (heartbeatBusy) return;
      heartbeatBusy = true;
      try { await post('/heartbeat', { owner }, { timeout: 5000 }); }
      catch (cause) { heartbeatError = cause; }
      finally { heartbeatBusy = false; }
    }, 5000);
    const deadline = Date.now() + 60000;
    while (true) {
      checkAbort();
      const job = ownJob(await request(target, '/api/queue', { signal }), id, owner);
      if (job.state === 'preparing') break;
      if (!['queued', 'checking'].includes(job.state)) throw new Error(job.error || `Queue job ${job.state}`);
      if (Date.now() > deadline) throw Object.assign(new Error('Queue preparation timed out'), { code: 'ETIMEDOUT' });
      onUpdate({ phase: 'verifying', installProgress: null });
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    checkAbort();
    return await transfer({ id, owner, cancel, checkAbort,
      job: async () => ownJob(await request(target, '/api/queue', { timeout: 5000 }), id, owner),
      attach: path => post('/attach', { id, owner, path }, { timeout: 15000 }) });
  } catch (cause) {
    if (id) {
      const canceled = await cancel().then(() => true, () => false);
      if (signal?.aborted) throw Object.assign(new Error(canceled ? 'Canceled' : 'Cancel result unknown'),
        { code: canceled ? 'TASK_CANCELED' : 'RESULT_UNCONFIRMED' });
    }
    throw cause;
  } finally {
    clearInterval(heartbeat);
    // Each desktop task has its own owner, so disconnect cannot affect other sources.
    await post('/disconnect', { owner }, { timeout: 5000 }).catch(() => {});
  }
}

module.exports = { run, ownJob };
