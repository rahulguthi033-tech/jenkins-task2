const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Jenkins CI/CD Project</title>
            <style>
                body {
                    background: #171717;
                    color: white;
                    font-family: Arial;
                    text-align: center;
                    padding-top: 100px;
                }

                h1 {
                    color: #4ade80;
                }

                p {
                    font-size: 20px;
                }
            </style>
        </head>

        <body>
            <h1>Welcome to Rahul's DevOps Project!</h1>
            <h2>My Automatic Jenkins CI/CD Pipeline</h2>
            <p>Build | Test | Deploy</p>
            <p>Application Running Successfully!</p>
        </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Application running on port ${PORT}`);
});
