import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { readRelease, updatePage } from './release-notes.mjs';

const repo = 'datlu0812/VlkAppDocs';
const page = 'UserGuide-Home/README.md';

export async function downloadInstaller(response, release, path) {
  assert.equal(response.status, 200, 'Installer unavailable');
  assert.equal(Number(response.headers.get('content-length')), release.sizeBytes, 'Unexpected size');
  const hash = createHash('sha256');
  let size = 0;
  await pipeline(response.body, async function* (stream) {
    for await (const chunk of stream) {
      size += chunk.length;
      assert.ok(size <= release.sizeBytes);
      hash.update(chunk);
      yield chunk;
    }
  }, createWriteStream(path, { flags: 'wx' }));
  assert.equal(size, release.sizeBytes);
  assert.equal(hash.digest('hex'), release.sha256, 'Installer checksum mismatch');
}

export function assetLink(data, release, tag) {
  const asset = data.assets.find(a => a.name === release.fileName);
  assert.ok(!data.draft && data.tag_name === tag && asset?.state === 'uploaded', 'Missing public installer');
  assert.equal(asset.size, release.sizeBytes);
  assert.equal(asset.digest, 'sha256:' + release.sha256, 'This build already has a different installer');
  const url = 'https://github.com/' + repo + '/releases/download/' + tag + '/' + release.fileName;
  assert.equal(asset.browser_download_url, url);
  return url;
}

async function findRelease(tag) {
  const response = await fetch('https://api.github.com/repos/' + repo + '/releases/tags/' + tag, {
    headers: { Authorization: 'Bearer ' + process.env.GH_TOKEN },
    redirect: 'error', signal: AbortSignal.timeout(30000)
  });
  if (response.status === 404) return null;
  assert.ok(response.ok, 'GitHub API returned ' + response.status);
  return response.json();
}

export function pendingReleases(response, channel, markdown) {
  const latest = readRelease(response, channel);
  const pending = [];
  for (const item of (response.previousReleases ?? []).slice(0, 4).reverse()) {
    if (item.channel !== channel || markdown.includes('/antsoft-' + channel + '-' + item.version + '-' + item.build + '/' + item.fileName + ')')) continue;
    pending.push(readRelease({ channel, latest: item }, channel));
  }
  return [...pending, latest];
}

export async function sync({ channel, api, publish = false }) {
  assert.ok(['dev', 'prod'].includes(channel));
  const endpoint = new URL('/api/app-updates/check?currentVersion=0.0.0&arch=x64&includeHistory=true', api);
  assert.equal(endpoint.protocol, 'https:');
  const response = await fetch(endpoint, { redirect: 'error', signal: AbortSignal.timeout(30000) });
  assert.ok(response.ok, 'Update API returned ' + response.status);
  const markdown = await readFile(page, 'utf8');
  if (publish) {
    assert.equal(process.env.GITHUB_REPOSITORY, repo);
    assert.equal(process.env.GITHUB_REF, 'refs/heads/main');
    assert.ok(process.env.GH_TOKEN);
  }
  let updated = markdown;
  for (const release of pendingReleases(await response.json(), channel, markdown)) {
    updated = await archive(release, updated, publish);
  }
  if (!publish) return updated;
  if (updated !== markdown) await writeFile(page, updated);
}

async function archive(release, markdown, publish) {
  const { version, build, fileName, channel } = release;
  const tag = ['antsoft', channel, version, build].join('-');
  const url = 'https://github.com/' + repo + '/releases/download/' + tag + '/' + fileName;
  const updated = updatePage(markdown, release, url);
  let existing = publish && await findRelease(tag);
  if (!existing) {
    const dir = await mkdtemp(join(tmpdir(), 'antsoft-'));
    try {
      const path = join(dir, fileName);
      // Only bytes matching the HTTPS manifest can reach GitHub.
      const installer = await fetch(release.source, { redirect: 'error', signal: AbortSignal.timeout(300000) });
      await downloadInstaller(installer, release, path);
      console.log('Verified', tag, release.sha256);
      if (!publish) return updated;
      execFileSync('gh', ['release', 'create', tag, path, '--repo', repo,
        '--target', process.env.GITHUB_SHA, '--title', 'ANTSoft ' + version + ' · ' + build + ' · ' + channel.toUpperCase(),
        '--notes', 'Xem [các thay đổi của ANTSoft](https://vlk-group-1.gitbook.io/vlk-group-docs).'
      ], { stdio: 'inherit' });
      existing = await findRelease(tag);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  }
  assert.equal(assetLink(existing, release, tag), url);
  return updated;
}

if (import.meta.main) {
  const preview = await sync({
    channel: process.env.RELEASE_CHANNEL || 'dev',
    api: process.env.RELEASE_API || 'https://api-dev.vlkgroup.com.vn',
    publish: process.argv[2] === '--publish'
  });
  if (preview) console.log(preview);
}
