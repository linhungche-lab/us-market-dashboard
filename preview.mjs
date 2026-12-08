import http from 'node:http';
import worker from './dist/server/index.js';

const port = Number(process.env.PORT || 4173);

http.createServer(async (req, res) => {
  try {
    const request = new Request(
      new URL(req.url, 'http://localhost')
    );

    const response = await worker.fetch(request);

    res.writeHead(
      response.status,
      Object.fromEntries(response.headers)
    );

    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error);
    res.writeHead(500);
    res.end('服務暫時無法使用');
  }
}).listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
