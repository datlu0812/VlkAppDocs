import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { readRelease, updatePage } from './release-notes.mjs';
import { assetLink, downloadInstaller, pendingReleases } from './sync-release.mjs';

const data = Buffer.from('installer');
const latest = {
  channel: 'dev', version: '0.3.2', build: '202612.0200', storageVersion: '0.3.2+202612.0200',
  fileName: 'VLK_Accounting_Setup_0_3_2_202612_0200.exe', arch: 'x64',
  url: 'https://example.org/dev/VLK_Accounting_Setup_0_3_2_202612_0200.exe',
  sha256: createHash('sha256').update(data).digest('hex'), sizeBytes: data.length,
  publishedAt: '2026-12-22T18:30:00Z', releaseNotes: 'Tiền lương\r\n- Lập bảng lương\r\n- Chọn [26]'
};
const read = overrides => readRelease({ channel: 'dev', latest: { ...latest, ...overrides } }, 'dev');
const release = read({});
const intro = '---\nicon: burst-new\n---\n\n# Có gì mới giữa các phiên bản';
const tag = 'antsoft-dev-0.3.2-202612.0200';
const url = 'https://github.com/datlu0812/VlkAppDocs/releases/download/' + tag + '/' + release.fileName;

test('catches up oldest first and skips documented builds or other channels', () => {
  const prior = number => ({ ...latest, build: '202612.' + number, storageVersion: '0.3.2+202612.' + number,
    url: latest.url.replace('0200.exe', number + '.exe'),
    fileName: 'VLK_Accounting_Setup_0_3_2_202612_' + number + '.exe' });
  const response = { channel: 'dev', latest, previousReleases: [
    prior('0199'), prior('0198'), prior('0197'), { ...prior('0196'), channel: 'stag' }
  ] };
  const page = '[Tải xuống](https://example.org/antsoft-dev-0.3.2-202612.0197/' + prior('0197').fileName + ')';
  assert.deepEqual(pendingReleases(response, 'dev', page).map(r => r.build),
    ['202612.0198', '202612.0199', '202612.0200']);
  assert.deepEqual(pendingReleases({ channel: 'dev', latest }, 'dev', ''), [release]);
});

test('rejects other channels, mismatched builds, empty notes and invalid hashes', () => {
  for (const item of [{ channel: 'stag' }, { fileName: '../other.exe' }, { build: '202612.0201' },
    { sha256: 'abcd' }, { releaseNotes: '   ' }, { publishedAt: null }, { url: latest.url.replace('/dev/', '/stag/') }]) {
    assert.throws(() => read(item));
  }
});

test('renders Vietnamese dates, groups and a download link without exposing raw URLs', () => {
  const placeholder = '<figure><img src="https://images.unsplash.com/photo-1604151364473-02e3e26124a6?a" alt=""><figcaption></figcaption></figure>';
  const page = updatePage(intro + '\n\n' + placeholder, release, url);
  assert.ok(page.startsWith(intro + '\n\n## Phiên bản 0.3.2 · 202612.0200 · DEV'));
  assert.ok(page.includes('23/12/2026 · [Tải xuống](' + url + ')'));
  assert.ok(page.includes('**Tiền lương**\n\n* Lập bảng lương\n* Chọn \\[26\\]'));
  assert.equal(updatePage(page, release, url), page);
  assert.throws(() => updatePage('# Other', release, url));
});

test('preserves earlier builds and replaces the same build without duplicate entries', () => {
  const older = updatePage(intro + '\n\nGiới thiệu', release, url);
  const next = { ...release, build: '202612.0201', notes: 'Ghi chú mới' };
  const page = updatePage(older, next, 'https://example.org/new');
  const edited = updatePage(page, { ...next, notes: 'Đã sửa' }, 'https://example.org/new');
  assert.ok(edited.includes('Giới thiệu'));
  assert.equal(edited.match(/^## Phiên bản/gm).length, 2);
  assert.ok(edited.indexOf('Đã sửa') < edited.indexOf('Tiền lương'));
  assert.ok(!edited.includes('Ghi chú mới'));
  assert.ok(edited.includes(url));
});

test('rejects a broken or different installer before upload', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'release-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const response = () => new Response(data, { headers: { 'Content-Length': data.length } });
  const path = join(dir, 'verified');
  await downloadInstaller(response(), release, path);
  assert.deepEqual(await readFile(path), data);
  await assert.rejects(downloadInstaller(new Response('', { status: 404 }), release, path), /unavailable/);
  await assert.rejects(downloadInstaller(response(), { ...release, sizeBytes: 2 }, path), /size/);
  await assert.rejects(downloadInstaller(response(), { ...release, sha256: '0'.repeat(64) }, path + '2'), /checksum/);
});

test('only links a published release with the correct GitHub digest', () => {
  const asset = { name: release.fileName, state: 'uploaded', digest: 'sha256:' + release.sha256,
    size: data.length, browser_download_url: url };
  const existing = { tag_name: tag, assets: [asset] };
  assert.equal(assetLink(existing, release, tag), url);
  assert.throws(() => assetLink({ ...existing, draft: true }, release, tag));
  assert.throws(() => assetLink(existing, { ...release, sha256: '0'.repeat(64) }, tag));
});
