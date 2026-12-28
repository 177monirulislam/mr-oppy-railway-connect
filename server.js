const http = require("node:http");

const port = Number(process.env.PORT || 3000);
const startedAt = Date.now();

const server = http.createServer((req, res) => {
  res.setHeader("content-type", "application/json; charset=utf-8");

  if (req.url === "/health") {
    res.writeHead(200);
    return res.end(JSON.stringify({ ok: true }));
  }

  if (req.url === "/status") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      service: "railway-status-service",
      state: "running",
      uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
      note: "This service monitors its own availability; it does not run or control an Android APK."
    }));
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    message: "Railway status service is online.",
    endpoints: ["/health", "/status"]
  }));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Listening on port ${port}`);
});
