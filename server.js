const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const DIR = __dirname;

const server = http.createServer((req, res) => {
    let filePath = path.join(DIR, req.url === '/' ? 'index.html' : req.url);
    
    const extname = path.extname(filePath);
    const contentTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif'
    };

    fs.stat(filePath, (err, stat) => {
        if (err) {
            res.writeHead(404);
            res.end('File not found');
            return;
        }

        const contentType = contentTypes[extname] || 'text/plain';
        res.writeHead(200, { 'Content-Type': contentType });
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Server error');
            } else {
                res.end(data);
            }
        });
    });
});

server.listen(PORT, () => {
    console.log(`Bitcoin Price Tracker running at http://localhost:${PORT}`);
});
