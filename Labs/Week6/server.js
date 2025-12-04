const http = require('http');

// port
const port = 8080;

// Create server
const server = http.createServer((req, res) => {
    const url = req.url;
    // header
    res.writeHead(200, {'Content-Type': 'text/plain'});
    // Route handling
    if (url === '/' || url === '/home') {
        // Home
        res.end('This is home page. Nguyen Vuong Nhat Huy COMP1842 ');
    } 
    else if (url === '/student') {
        // Student
        res.end('This is student page');
    } 
    else if (url === '/admin') {
        // Admin
        res.end('This is admin page');
    } 
    else if (url === '/data') {
        // data
        res.end('{"message":"Hello world Json"}');
    } 
    else {
        // Invalid request
        res.end('Invalid Request!');
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}. Nguyen Vuong Nhat Huy COMP1842`);
});