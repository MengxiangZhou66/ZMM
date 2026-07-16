const http = require('http');
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.md': 'text/markdown; charset=utf-8' };

http.createServer((request, response) => {
  let requested = decodeURIComponent(request.url.split('?')[0]);
  if (requested === '/') requested = '/index.html';
  const file = path.resolve(root, `.${requested}`);
  if (!file.startsWith(root)) { response.writeHead(403); response.end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) { response.writeHead(404); response.end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    response.end(data);
  });
}).listen(8080, '127.0.0.1', () => console.log('Preview: http://127.0.0.1:8080'));
