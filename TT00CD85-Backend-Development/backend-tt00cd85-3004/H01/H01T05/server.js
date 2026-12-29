import http from "http";
import { getSystemInfo } from "./system-utils.js";

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const url = req.url;

  if (url === "/api/system") {
    const data = await getSystemInfo();

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  if (url === "/api/time") {
    const now = new Date();

    const data = {
      iso: now.toISOString(),
      unix: Date.now()
    };

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  if (url === "/") {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>H01 Task 5 API</title>
</head>
<body>
  <h1>Welcome to H01 Task 5 API</h1>
  <p>Available routes:</p>
  <ul>
    <li><a href="/api/system">/api/system</a></li>
    <li><a href="/api/time">/api/time</a></li>
  </ul>
</body>
</html>
`;

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Not Found" }, null, 2));
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});