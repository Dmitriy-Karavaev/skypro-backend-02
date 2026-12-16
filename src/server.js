const http = require('http');
const getUsers = require('./users');

const PORT = process.env.PORT || 3003;

const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1');
  const params = url.searchParams;

  const send = (statusCode, body = '', contentType = 'text/plain; charset=utf-8') => {
    response.writeHead(statusCode, { 'Content-Type': contentType });
    response.end(body);
  };

  if (params.has('hello')) {
    const name = params.get('hello');
    return name ? send(200, `Hello, ${name}`) : send(400, 'Enter a name');
  }

  if (params.has('users')) {
    try {
      return send(200, JSON.stringify(getUsers()), 'application/json');
    } catch (error) {
      return send(500);
    }
  }

  if ([...params.keys()].length === 0) {
    return send(200, 'Hello, World!');
  }

  send(500);
});

server.listen(PORT, () => {
  console.log(`Сервер запущен: http://127.0.0.1:${PORT}`);
});
