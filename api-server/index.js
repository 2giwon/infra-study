// EC2 실습용 최소 HTTP 서버 (세션 1)
// 실행: node index.js → curl <public-ip>:3000
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("hello from tiger 🐯\n");
});

server.listen(3000, () => {
  console.log("listening on :3000");
});
