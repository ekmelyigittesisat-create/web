import { execFileSync } from 'node:child_process';
import { mkdtempSync, cpSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = process.cwd();
const dist = resolve(root, 'dist');
if (!existsSync(join(dist, 'index.html'))) throw new Error('Run npm run build first.');
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'] }).trim();
const remote = git(['remote', 'get-url', 'origin']);
const temp = mkdtempSync(join(tmpdir(), 'ekmel-pages-'));
try {
  const published = git(['ls-remote', '--heads', remote, 'gh-pages']);
  if (published) {
    git(['clone', '--single-branch', '--branch', 'gh-pages', '--depth', '1', remote, temp]);
    for (const item of readdirSync(temp)) {
      if (item !== '.git') rmSync(join(temp, item), { recursive: true, force: true });
    }
  } else {
    git(['init', '-b', 'gh-pages'], temp);
    git(['remote', 'add', 'origin', remote], temp);
  }
  cpSync(dist, temp, { recursive: true });
  git(['add', '--all'], temp);
  if (!git(['status', '--porcelain'], temp)) {
    console.log('Published files are already up to date.');
  } else {
    git(['commit', '-m', 'Publish Ekmel Yigit Tesisat website'], temp);
    console.log(git(['push', 'origin', 'gh-pages'], temp));
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
