// 세션 1 실습용 최소 HTTP 서버 (강의 원본)
// EC2에서: mkdir ~/app && 이 파일을 ~/app/index.js로 → node index.js
// 로컬에서 전송: scp api-server/index.js tiger:~/app/index.js
const http = require("node:http");

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello World\n");
  })
  .listen(3000, () => console.log("http://localhost:3000"));
