// A stand-in for the NestJS API, for the Playwright tests only. It records the chats the
// website saves, and can fail a save on request (when the chat contains a marker text).
// Not part of the app. Port 4010 (see playwright.config.ts).
import { createServer } from "node:http";

const PORT = 4010;
const saved = [];
const failMarkers = new Set();
let nextId = 1;

const send = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(body === undefined ? "" : JSON.stringify(body));
};

const readJson = (req) =>
  new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (error) {
        reject(error);
      }
    });
  });

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/__saved") {
    return send(res, 200, saved);
  }
  if (req.method === "POST" && url.pathname === "/__fail-when-contains") {
    const { text } = await readJson(req);
    failMarkers.add(text);
    return send(res, 204);
  }
  if (req.method === "POST" && url.pathname === "/__clear-failures") {
    failMarkers.clear();
    return send(res, 204);
  }

  if (req.method === "POST" && url.pathname === "/support/conversations") {
    const body = await readJson(req);
    const text = JSON.stringify(body);
    if ([...failMarkers].some((marker) => text.includes(marker))) {
      return send(res, 502, { message: "Stub: the save failed." });
    }
    saved.push({
      body,
      guestSession: req.headers["x-guest-session"] ?? null,
      authorization: req.headers.authorization ?? null,
    });
    return send(res, 200, { conversationId: String(nextId++) });
  }

  send(res, 404, { message: "Not found" });
}).listen(PORT, () => console.log(`stub API on http://localhost:${PORT}`));
