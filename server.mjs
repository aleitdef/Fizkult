import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.dirname(fileURLToPath(import.meta.url));
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

http.createServer((request, response) => {
  const requestPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const requestedFile = path.resolve(projectDir, `.${requestPath === "/" ? "/index.html" : requestPath}`);
  if (!requestedFile.startsWith(projectDir + path.sep)) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  fs.readFile(requestedFile, (error, contents) => {
    if (error) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, { "Content-Type": mimeTypes[path.extname(requestedFile)] || "application/octet-stream" });
    response.end(contents);
  });
}).listen(4173, "127.0.0.1", () => {
  console.log("Home screen preview: http://127.0.0.1:4173");
});
