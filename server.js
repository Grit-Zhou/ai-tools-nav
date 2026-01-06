const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = '.';

const server = http.createServer((req, res) => {
    // 处理根路径
    let filePath = req.url === '/' ? 
        path.join(PUBLIC_DIR, 'index.html') : 
        path.join(PUBLIC_DIR, req.url);
    
    // 读取文件
    fs.readFile(filePath, (err, content) => {
        if (err) {
            // 404错误
            res.writeHead(404);
            res.end('File not found');
        } else {
            // 设置Content-Type
            let contentType = 'text/html';
            if (filePath.endsWith('.css')) {
                contentType = 'text/css';
            } else if (filePath.endsWith('.js')) {
                contentType = 'text/javascript';
            }
            
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});