'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { run, ownJob } = require('../src/pkg/install-queue');
const { loadDecision } = require('../src/ps5/manager-client');

const selected = { size: 1234, details: { title_name: 'Fixture', title_id: 'PPSA00001', pkg_type: 'base', app_version: '1.00' } };
const target = { address: '127.0.0.1', managerPort: 8844 };

test('a queue status from a different source cannot confirm this task', () => {
  assert.throws(() => ownJob({ jobs: [{ id: 4, source_id: 'foreign', state: 'completed' }] }, 4, 'local'),
    cause => cause.code === 'RESULT_UNCONFIRMED');
  assert.throws(() => ownJob({ jobs: [] }, 4, 'local'), cause => cause.code === 'RESULT_UNCONFIRMED');
});

for (const mode of ['failure', 'cancel', 'foreign']) {
  test(`queue ${mode} cleans up only the admitted task and its source`, async t => {
    let owner;
    const mutations = [];
    const controller = new AbortController();
    t.mock.method(global, 'fetch', async (url, options = {}) => {
      const route = new URL(url).pathname;
      const body = options.body && JSON.parse(options.body);
      if (options.method === 'POST') mutations.push({ route, body });
      if (route === '/api/queue' && options.method === 'POST') {
        owner = body.jobs[0].owner;
        return Response.json({ success: true, ids: [4] });
      }
      if (route === '/api/queue') {
        if (mode === 'cancel') controller.abort();
        return Response.json({ jobs: [{ id: 4, source_id: mode === 'foreign' ? 'foreign' : owner.slice(0, 16), state: 'preparing' },
          { id: 99, source_id: 'another-source', state: 'installing' }] });
      }
      return Response.json({ success: true });
    });
    let transferred = false;
    await assert.rejects(run(selected, target, { signal: controller.signal, onUpdate() {} }, async () => {
      transferred = true;
      throw new Error('Transfer failure');
    }), mode === 'failure' ? /Transfer failure/ : cause => cause.code === (mode === 'cancel' ? 'TASK_CANCELED' : 'RESULT_UNCONFIRMED'));
    assert.equal(transferred, mode === 'failure');
    assert.deepEqual(mutations.filter(x => x.route === '/api/queue/cancel').map(x => x.body), [{ id: 4 }]);
    assert.deepEqual(mutations.at(-1), { route: '/api/queue/disconnect', body: { owner } });
  });
}

test('queued console work prevents service reload even when installer is idle', () => {
  assert.throws(() => loadDecision({ upload: { active: false }, install: { is_installing: false }, queueBusy: true }, true),
    cause => cause.code === 'MANAGER_BUSY');
});
