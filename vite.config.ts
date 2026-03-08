import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { buildContactSuccessMessage, validateContactPayload } from "./server/contact";

function readRequestBody(request: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];

    request.on("data", (chunk: Uint8Array) => {
      chunks.push(chunk);
    });

    request.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });

    request.on("error", (error) => {
      reject(error);
    });
  });
}

function sendJson(response: ServerResponse, statusCode: number, payload: unknown) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(payload));
}

function contactApiPlugin(): Plugin {
  return {
    name: "projektprints-contact-api",
    configureServer(server) {
      server.middlewares.use("/api/contact", async (request, response) => {
        if (request.method === "OPTIONS") {
          response.statusCode = 204;
          response.end();
          return;
        }

        if (request.method !== "POST") {
          sendJson(response, 405, {
            ok: false,
            message: "Method not allowed.",
          });
          return;
        }

        try {
          const requestBody = await readRequestBody(request);
          const payload = requestBody.length > 0 ? JSON.parse(requestBody) : {};

          const validation = validateContactPayload(payload);

          if (!validation.ok) {
            sendJson(response, 422, {
              ok: false,
              message: validation.message,
            });
            return;
          }

          sendJson(response, 200, {
            ok: true,
            message: buildContactSuccessMessage(payload),
          });
        } catch {
          sendJson(response, 400, {
            ok: false,
            message: "Invalid request body.",
          });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), contactApiPlugin()],
  server: {
    host: true,
  },
  preview: {
    host: true,
  },
});
