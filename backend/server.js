const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({
    message: 'สวัสดีจาก backend',
    time: new Date().toLocaleString('th-TH')
  }));
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});