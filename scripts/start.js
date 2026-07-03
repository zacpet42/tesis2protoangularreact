const { spawn } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const processes = [
  {
    name: 'React',
    cwd: path.join(root, 'react-app'),
    args: ['start'],
    env: { ...process.env, BROWSER: 'none', PORT: '3000' },
  },
  {
    name: 'Angular',
    cwd: path.join(root, 'angular-app'),
    args: ['start', '--', '--port', '4200', '--host', '127.0.0.1'],
    env: { ...process.env },
  },
];

let shuttingDown = false;

const children = processes.map((processConfig) => {
  const child = spawn(npmCommand, processConfig.args, {
    cwd: processConfig.cwd,
    env: processConfig.env,
    stdio: 'inherit',
  });

  child.on('exit', (code) => {
    if (!shuttingDown && code !== 0) {
      console.error(`${processConfig.name} finalizo con codigo ${code}.`);
      shutdown(code || 1);
    }
  });

  return child;
});

function shutdown(exitCode = 0) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  children.forEach((child) => {
    if (!child.killed) {
      child.kill();
    }
  });
  process.exit(exitCode);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

console.log('React:  http://localhost:3000');
console.log('Angular: http://localhost:4200');
