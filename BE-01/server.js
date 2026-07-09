const http = require('http');

const routes = {
    '/health': () => ({status: 'ok'}),
    '/time': () => ({now: new Date().toISOString() }),
};

const server = http.createServer((req, res) => {
    const handler = routes[req.url];
    res.setHeader('Content-Type', 'application/json');

    if (!handler) {
        res.writeHead(404);
        return res.end(JSON.stringify({error: 'not found'}));
    }

    res.writeHead(200);
    res.end(JSON.stringify(handler()));
})
server.listen(3000, () => console.log('listening on :3000'));