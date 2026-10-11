'use strict';

const CATALOG = Object.freeze({
  garlicSaveMgr: Object.freeze({
    id: 'garlicSaveMgr', name: 'Garlic SaveMgr', version: 'v1.7', verification: 'sent',
    source: 'https://github.com/earthonion/garlic-savemgr',
    release: 'https://github.com/earthonion/garlic-savemgr/releases/tag/v1.7',
    asset: 'garlic-savemgr.elf', size: 1497744,
    sha256: '124051ab3a762474720ae53187d2920bc96d6be1d69aa298e715667efc385a2f',
  }),
  y2jb: Object.freeze({
    id: 'y2jb', name: 'Y2JB Autoloader', version: 'v1.0.0-fb17d16', format: 'dat', verification: 'ftp',
    source: 'https://github.com/itsPLK/ps5-y2jb-autoloader',
    release: 'https://github.com/itsPLK/ps5-y2jb-autoloader/releases/tag/v1.0.0-fb17d16',
    asset: 'download0.dat', size: 336789504,
    sha256: 'ae9ee93a4ddb0ab7cd98aa38cd78484469e51bd453a2c629e8ca90e30cf468bf',
    license: 'GPL-3.0 / MIT',
  }),
  y2jbLegacy: Object.freeze({
    id: 'y2jbLegacy', name: 'Y2JB Autoloader (legacy)', version: 'v0.9.1', format: 'dat', verification: 'ftp',
    source: 'https://github.com/itsPLK/ps5-y2jb-autoloader',
    release: 'https://github.com/itsPLK/ps5-y2jb-autoloader/releases/tag/v0.9.1-36381e4',
    asset: 'download0.dat', size: 336789504,
    sha256: '19c224c64d9967ecf2c1a2fe4ed6d19afab587adc15c08a3f88bd687149591a9',
    license: 'GPL-3.0 / MIT',
  }),
  autoloader: Object.freeze({
    id: 'autoloader', name: 'WebKit Autoloader', version: 'v0.6.1', verification: 'sent',
    source: 'https://github.com/itsPLK/ps5-webkit-autoloader',
    release: 'https://github.com/itsPLK/ps5-webkit-autoloader/releases/tag/v0.6.1',
    asset: 'webkit-autoloader-installer_v0.6.1.elf', size: 3556608,
    sha256: 'f662c75a502e4f1bc41b055dcb490625f8222c499ce437dc80f439a3a279e93f',
    license: 'GPL-3.0',
  }),
  pkgManager: Object.freeze({
    id: 'pkgManager', name: 'PKG Manager', version: 'v1.5.1', verification: 'pkgManager',
    source: 'https://github.com/itsPLK/ps5-pkg-manager',
    release: 'https://github.com/itsPLK/ps5-pkg-manager/releases/tag/v1.5.1',
    asset: 'pkg-manager_v1.5.1.elf', size: 1988168,
    sha256: '82e3548edcc41419b644482cccaef65689334fc0315dc20247f48b90bf182dca',
    license: 'GPL-3.0',
  }),
  kstuffLite: Object.freeze({
    id: 'kstuffLite', name: 'Kstuff-lite (EchoStretch)', version: 'v1.11', verification: 'sent',
    source: 'https://github.com/EchoStretch/kstuff-lite',
    release: 'https://github.com/EchoStretch/kstuff-lite/releases/tag/v1.11',
    asset: 'kstuff.elf', size: 1737080,
    sha256: 'ab9a6cb4d3b1daf139d4d646e402b1cf569071acd64599c936d7a3a6164dc779',
    prerelease: true,
  }),
  kstuffDrakmor: Object.freeze({
    id: 'kstuffDrakmor', name: 'Kstuff FPKG (drakmor test)', version: '1.13-fpkg-dr-test5', verification: 'sent',
    source: 'https://gbatemp.net/attachments/kstuff-1-13-fpkg-dr-test5-elf-7z.593030/',
    url: 'https://gbatemp.net/attachments/kstuff-1-13-fpkg-dr-test5-elf-7z.593030/',
    asset: 'kstuff-1.13-fpkg-dr-test5.elf', size: 1802280,
    sha256: '829b45fe871dd64fbd53874ae4558076c2f1e1f203fe1ab52db5510d5fc45923',
    archive: Object.freeze({ format: '7z', size: 655243,
      sha256: '60ad3a57276fa665b9b948ab18d068f7dbbdd0263d21eab6c88375c4a3bd13b6' }),
  }),
  payloadManager: Object.freeze({
    id: 'payloadManager', name: 'Payload Manager', version: 'v0.5.2', verification: 'payloadManager',
    source: 'https://github.com/itsPLK/ps5-payload-manager',
    release: 'https://github.com/itsPLK/ps5-payload-manager/releases/tag/v0.5.2',
    asset: 'pldmgr_v0.5.2.elf', size: 2410776,
    sha256: '62b3ba2a4937c2afc502f9a4e7242cca538610ebb4ae2800c7c6f72e7f268e7c',
    license: 'GPL-3.0',
  }),
  shadowMountPlus: Object.freeze({
    id: 'shadowMountPlus', name: 'ShadowMountPlus', version: '1.7beta2', verification: 'sent',
    source: 'https://github.com/drakmor/ShadowMountPlus',
    release: 'https://github.com/drakmor/ShadowMountPlus/releases/tag/1.7beta2',
    asset: 'shadowmountplus.elf', size: 2437704,
    sha256: '3f716a7b2220c7e87e87452ae05cad689ef842d3beb4cdad6c526cb6dfc2b6b5',
    license: 'GPL-3.0',
  }),
  shadowMountPlusLatest: Object.freeze({
    id: 'shadowMountPlusLatest', name: 'ShadowMountPlus 1.7-beta5fix1', version: '1.7-beta5fix1', verification: 'sent',
    source: 'https://github.com/drakmor/ShadowMountPlus',
    release: 'https://github.com/drakmor/ShadowMountPlus/releases/tag/1.7-beta5fix1',
    asset: 'shadowmountplus.elf', size: 2498376,
    sha256: 'e85fd63b705498488f39c09c9aea6f9fa22e0df2e932865de49a8cedf25172d5',
    license: 'GPL-3.0',
  }),
  ftpServer: Object.freeze({
    id: 'ftpServer', name: 'FTP Server (drakmor)', version: '1.16-ng-stable', verification: 'sent',
    source: 'https://github.com/drakmor/ftpsrv',
    release: 'https://github.com/drakmor/ftpsrv/releases/tag/1.16-ng-stable',
    asset: 'ftpsrv-ps5.elf', size: 230640,
    sha256: 'f19ae469b25453a7a4af4529527521d31f143100f18a2c6839666e7121c8bd32',
    license: 'GPL-3.0',
  }),
  webFileManager: Object.freeze({
    id: 'webFileManager', name: 'PS5 Web File Manager', version: 'v1.10', verification: 'sent',
    source: 'https://github.com/owendswang/ps5-web-file-manager',
    release: 'https://github.com/owendswang/ps5-web-file-manager/releases/tag/v1.10',
    asset: 'web-file-mgr-v1.10.elf', size: 460568,
    sha256: '409145ec9a1c338ecb5f6f917c3b057c4ba48bfae2e86d621e19dda7ac129bd3',
    license: 'GPL-3.0',
  }),
});

function component(id) {
  if (!Object.hasOwn(CATALOG, id)) throw Object.assign(new Error('Unknown component'), { code: 'UNKNOWN_COMPONENT' });
  const item = CATALOG[id];
  return { ...item, url: item.url || `${item.release.replace('/tag/', '/download/')}/${item.asset}` };
}

module.exports = { CATALOG, component };
