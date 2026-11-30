const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const pages = {
  "/": "index.html",
  "/about": "about.html",
  "/contact-me": "contact-me.html",
};

const server = http.createServer((req, res) => {
  const requestedPage = pages[req.url];
  const isNotFound = !requestedPage;

  const fileName = requestedPage || "404.html";
  const filePath = path.join(__dirname, fileName);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      res.statusCode = 500;
      res.end("Internal Server Error");
      return;
    }

    if (isNotFound) {
      res.statusCode = 404;
    }

    res.setHeader("Content-Type", "text/html; charset=UTF-8");
    res.end(data);
  });
});

server.listen(8080, () => {
  console.log("Server is running on port 8080");
});
