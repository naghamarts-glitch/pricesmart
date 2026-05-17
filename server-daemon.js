const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const PID_FILE = '/home/z/my-project/.server.pid';
const LOG_FILE = '/home/z/my-project/dev.log';

function startServer() {
  const logFd = fs.openSync(LOG_FILE, 'a');
  
  const child = spawn('node', [path.join(__dirname, 'node_modules/.bin/next'), 'dev', '-p', '3000'], {
    cwd: '/home/z/my-project',
    detached: true,
    stdio: ['ignore', logFd, logFd],
    env: { ...process.env }
  });
  
  child.unref();
  
  fs.writeFileSync(PID_FILE, child.pid.toString());
  console.log(`Server started with PID ${child.pid}`);
}

startServer();
