import { execFileSync, spawnSync } from 'child_process';
import {
  chmodSync,
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

const ROOT = join(__dirname, '..', '..');

describe('script/todos', () => {
  let dir: string;
  let repo: string;
  let dockerLog: string;

  const git = (...args: string[]) =>
    execFileSync('git', ['-C', repo, ...args], { stdio: 'pipe' });

  const runTodos = () =>
    spawnSync('bash', [join(repo, 'script', 'todos')], {
      encoding: 'utf8',
      env: { ...process.env, PATH: `${dir}:${process.env.PATH}` },
    });

  beforeEach(() => {
    dir = realpathSync(mkdtempSync(join(tmpdir(), 'todos-')));
    repo = join(dir, 'repo');
    dockerLog = join(dir, 'docker.log');

    mkdirSync(join(repo, 'script'), { recursive: true });
    copyFileSync(join(ROOT, 'script', 'todos'), join(repo, 'script', 'todos'));
    git('init', '--quiet');

    const fakeDocker = join(dir, 'docker');
    writeFileSync(fakeDocker, `#!/bin/sh\necho "$@" > "${dockerLog}"\n`);
    chmodSync(fakeDocker, 0o755);
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('runs the pinned glyptodont image against the repository', () => {
    const result = runTodos();

    expect(result.status).toBe(0);
    const args = readFileSync(dockerLog, 'utf8');
    expect(args).toContain(`--volume ${repo}:/src:ro`);
    expect(args).toMatch(/johnsyweb\/glyptodont:[\d.]+@sha256:[a-f0-9]{64}/);
    expect(args).toContain('--directory /src');
  });

  it('refuses to run in a shallow clone', () => {
    const head = execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], {
      encoding: 'utf8',
    });
    writeFileSync(join(repo, '.git', 'shallow'), head);

    const result = runTodos();

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('needs full git history');
    expect(() => readFileSync(dockerLog)).toThrow();
  });
});
