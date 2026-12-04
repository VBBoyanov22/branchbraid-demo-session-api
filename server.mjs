import { createServer } from 'node:http';

createServer((request, response) => {
  if (request.method !== 'GET' || request.url !== '/api/session') {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ expires_at: '2030-01-01T00:00:00Z' }));
}).listen(3000, '127.0.0.1');
