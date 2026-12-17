const http = require("http");

function add(a, b) {
  return a + b;
}

const server = http.createServer((req, res) => {
  res.end("Hello DevOps! 2 + 3 = " + add(2, 3));
});

if (require.main === module) {
  server.listen(3000, () => console.log("App running on port 3000"));
}

module.exports = { add };