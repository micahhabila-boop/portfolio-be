const http = require('http')

const server = http.createServer((req, res) => {
    res.wrireHead(200, {'content-type':  'text/plain'});
    res.end("Hello world from node.js server")
})

server.listen(4000, () => console.log("server listening on port 4000"));