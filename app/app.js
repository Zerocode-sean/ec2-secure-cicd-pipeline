const http = require("node:http");

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT) || 3000;

function requestHandler(req, res) {
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify({
            status: "success",
            message: "Welcome to the EC2 Secure CI/CD Pipeline!",
            application: "ec2-secure-cicd-app",
            environment: process.env.NODE_ENV || "development"
        }));
    }

    if (req.method === "GET" && req.url === "/health") {
        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        return res.end(JSON.stringify({
            status: "healthy",
            timestamp: new Date().toISOString()
        }));
    }

    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        status: "error",
        message: "Route not found"
    }));
}

const server = http.createServer(requestHandler);

if (require.main === module) {
    server.listen(PORT, HOST, () => {
        console.log(`Application listening on http://${HOST}:${PORT}`);
    });
}

module.exports = { server, requestHandler };