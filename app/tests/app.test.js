const test = require("node:test");
const assert = require("node:assert/strict");
const { server } = require("../app");

test("GET / returns application information", async () => {
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));

    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, "success");
    assert.equal(body.application, "ec2-secure-cicd-app");

    await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
});

test("GET /health returns healthy status", async () => {
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));

    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, "healthy");

    await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
});