import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(readFileSync(join(root, 'src/data/delivery/pet-prism.json'), 'utf8'));
const { version, sourcePath, sourceCommit, sourceStatus, sha256 } = manifest;
const expectedSource = `tools/pet-prism/LYS_PET_分光盒裁切生成器_V${version}.html`;
const candidate = sourceStatus === 'PENDING_COMMIT' && sourceCommit === null;

if (!/^\d+\.\d+(?:\.\d+)?$/.test(version) || sourcePath !== expectedSource ||
    !/^[0-9a-f]{64}$/.test(sha256) ||
    (!candidate && (sourceStatus !== 'PINNED_COMMIT' || !/^[0-9a-f]{40}$/.test(sourceCommit ?? '')))) {
  throw new Error('Invalid PET prism release metadata');
}

const artifactPath = `projects/cyber-aquarium/tools/pet-prism/v${version}.html`;
// A non-HTML response keeps CDN features from rewriting the offline download.
const artifactPaths = [artifactPath, artifactPath + '.txt'];
const [directory, extra] = process.argv.slice(2);
if (extra) throw new Error('Usage: node scripts/sync-pet-prism.mjs [AQUARIUM_CHECKOUT | --check-dist]');

function verify(bytes, origin) {
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== sha256) throw new Error(`PET prism SHA-256 mismatch for ${origin}: ${actual}`);
}

if (!directory || directory === '--check-dist') {
  for (const artifact of artifactPaths) {
    verify(readFileSync(join(root, 'public', artifact)), 'public/' + artifact);
    if (directory === '--check-dist') verify(readFileSync(join(root, 'dist', artifact)), 'dist/' + artifact);
  }
} else {
  const result = candidate ? null : spawnSync('git', ['-C', directory, 'show', `${sourceCommit}:${sourcePath}`]);
  if (result && result.status !== 0) throw new Error('Cannot read the pinned artifact from the Aquarium Git repository');
  const bytes = result ? result.stdout : readFileSync(join(directory, sourcePath));
  verify(bytes, 'Aquarium source');
  for (const artifact of artifactPaths) {
    const destination = join(root, 'public', artifact);
    mkdirSync(dirname(destination), { recursive: true });
    const scratch = destination + '.' + randomUUID();
    try {
      writeFileSync(scratch, bytes, { flag: 'wx' });
      renameSync(scratch, destination);
    } finally {
      rmSync(scratch, { force: true });
    }
  }
}

console.log(`PET prism V${version} ${sourceStatus} ${sha256}`);
