import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const stateFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "data/mekuri-state.json");

function readState() {
  try {
    return fs.readFileSync(stateFile, "utf8");
  } catch {
    return "null";
  }
}

function writeState(raw) {
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("invalid");
  }
  if (parsed.marks != null && (typeof parsed.marks !== "object" || Array.isArray(parsed.marks))) {
    throw new Error("invalid");
  }
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify(parsed));
}

function mekuriState() {
  return {
    name: "mekuri-state",
    configureServer(server) {
      attachState(server.middlewares);
    },
    configurePreviewServer(server) {
      attachState(server.middlewares);
    },
  };
}

function attachState(middlewares) {
  middlewares.use((req, res, next) => {
    const pathOnly = (req.url || "").split("?")[0];
    if (pathOnly !== "/api/state") {
      next();
      return;
    }
    if (req.method === "GET") {
      res.setHeader("Content-Type", "application/json");
      res.setHeader("Cache-Control", "no-store");
      res.end(readState());
      return;
    }
    if (req.method === "PUT") {
      const chunks = [];
      let size = 0;
      req.on("data", (chunk) => {
        size += chunk.length;
        if (size > 1_000_000) {
          res.statusCode = 413;
          res.end();
          req.destroy();
        } else {
          chunks.push(chunk);
        }
      });
      req.on("end", () => {
        if (res.writableEnded) return;
        try {
          writeState(Buffer.concat(chunks).toString("utf8"));
          res.setHeader("Content-Type", "application/json");
          res.end('{"ok":true}');
        } catch {
          res.statusCode = 400;
          res.end();
        }
      });
      return;
    }
    res.statusCode = 405;
    res.end();
  });
}

export default defineConfig({
  plugins: [react(), mekuriState()],
});
