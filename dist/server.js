import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
// MIME types for different file extensions
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.svg': 'image/svg+xml',
};
// Create HTTP server
const server = http.createServer(async (req, res) => {
    try {
        // Parse the URL and remove query string
        let filePath = req.url?.split('?')[0] || '';
        // Default to index.html for root path
        if (filePath === '/' || filePath === '') {
            filePath = '/index.html';
        }
        // Construct full file path
        const fullPath = path.join(__dirname, 'public', filePath);
        // Security check - prevent directory traversal
        const publicDir = path.join(__dirname, 'public');
        const resolvedPath = path.resolve(fullPath);
        if (!resolvedPath.startsWith(publicDir)) {
            res.writeHead(403, { 'Content-Type': 'text/plain' });
            res.end('Forbidden');
            return;
        }
        // Try to read the file
        const data = await fs.readFile(fullPath);
        // Get file extension and corresponding MIME type
        const ext = path.extname(filePath).toLowerCase();
        const mimeType = mimeTypes[ext] || 'application/octet-stream';
        // Set appropriate headers
        res.writeHead(200, {
            'Content-Type': mimeType,
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
        });
        res.end(data);
    }
    catch (error) {
        // Handle file not found and other errors
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(`
        <html>
          <head><title>404 - File Not Found</title></head>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h1>404 - File Not Found</h1>
            <p>The requested file "${req.url}" could not be found.</p>
            <a href="/">Return to Home</a>
          </body>
        </html>
      `);
        }
        else {
            console.error('Server error:', error);
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error');
        }
    }
});
// Start server
server.listen(PORT, () => {
    console.log('🚀 E-commerce System Server Started');
    console.log('=====================================');
    console.log(`Server running at: http://localhost:${PORT}`);
    console.log(`Web Interface: http://localhost:${PORT}/`);
    console.log('=====================================');
    console.log('Features available:');
    console.log('✅ Product catalog with search and filtering');
    console.log('✅ Category browsing');
    console.log('✅ Discount and tax calculators');
    console.log('✅ System demonstrations');
    console.log('✅ Error handling examples');
    console.log('=====================================');
    console.log('Press Ctrl+C to stop the server');
});
// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('\n📴 Server shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});
process.on('SIGINT', () => {
    console.log('\n📴 Server shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});
//# sourceMappingURL=server.js.map