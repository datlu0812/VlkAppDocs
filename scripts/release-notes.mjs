import { strict as assert } from 'node:assert';

export function readRelease(response, channel) {
  const item = response.latest;
  assert.ok(item && response.channel === channel && item.channel === channel, 'Unexpected release channel');
  const { version, build, storageVersion, fileName, sizeBytes, publishedAt, sha256 } = item;
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.match(build, /^\d{6}\.\d{4}$/);
  assert.equal(storageVersion, version + '+' + build);
  assert.equal(fileName, 'VLK_Accounting_Setup_' + storageVersion.replace(/[.+]/g, '_') + '.exe');
  assert.equal(item.arch, 'x64');
  const source = new URL(item.url);
  assert.ok(['https:', 'http:'].includes(source.protocol) && !source.username && !source.password);
  assert.equal(source.pathname, '/' + channel + '/' + fileName);
  assert.match(sha256, /^[a-f0-9]{64}$/i);
  assert.ok(Number.isSafeInteger(sizeBytes) && sizeBytes > 0 && sizeBytes < 2 ** 31);
  assert.ok(Number.isFinite(Date.parse(publishedAt)), 'Missing publication date');
  const notes = (item.releaseNotes ?? '').trim();
  assert.ok(notes && notes.length <= 65535, 'Provide release notes before publishing');
  return { channel, version, build, fileName, sizeBytes, publishedAt, source: source.href, sha256: sha256.toLowerCase(), notes };
}

// Keep the headings and bullet lists used by the desktop updater.
function formatNotes(notes) {
  const lines = notes.split(/\r?\n/).map(line => line.trim());
  const result = [];
  let inList = false;
  for (const [index, line] of lines.entries()) {
    if (!line) continue;
    const bullet = /^[-*•]\s+/.test(line);
    const heading = !bullet && (/^#{1,6}\s/.test(line) || /^[-*•]\s+/.test(lines[index + 1]));
    const plain = line.replace(/^(?:[-*•]|#{1,6})\s+/, '').replace(/^\*\*(.+)\*\*$/, '$1');
    const text = plain.replace(/[\\*_~<>{}\[\]`|#!]/g, '\\$&');
    if (result.length && !(bullet && inList)) result.push('');
    result.push(bullet ? '* ' + text : heading ? '**' + text + '**' : text);
    inList = bullet;
  }
  return result.join('\n');
}

export function updatePage(markdown, release, download) {
  const { version, build, publishedAt, channel, notes } = release;
  const date = new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric'
  }).format(new Date(publishedAt));
  const title = '## Phiên bản ' + version + ' · ' + build + ' · ' + channel.toUpperCase();
  const entry = [
    title, date + ' · [Tải xuống](' + download + ')', formatNotes(notes)
  ].join('\n\n');

  const source = markdown.replace(/\r\n/g, '\n').trimEnd();
  const heading = /^# Có gì mới giữa các phiên bản$/m.exec(source);
  assert.ok(heading, 'Unexpected GitBook page. Check UserGuide-Home/README.md');
  const parts = source.split(/(?=^## Phiên bản \d+\.\d+\.\d+ · \d{6}\.\d{4} · (?:DEV|PROD)$)/m);
  const intro = parts.shift().replace(
    /\n+<figure><img src="https:\/\/images\.unsplash\.com\/photo-1604151364473-02e3e26124a6\?[^"]*" alt=""><figcaption><\/figcaption><\/figure>$/, ''
  ).trimEnd();
  const previous = parts.filter(part => part.split('\n', 1)[0] !== title);
  return [intro, entry, ...previous.map(part => part.trimEnd())].join('\n\n') + '\n';
}
