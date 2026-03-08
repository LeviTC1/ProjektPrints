import { buildContactSuccessMessage, validateContactPayload } from "../server/contact";

type RequestLike = {
  method?: string;
  body?: unknown;
  on?: (event: "data" | "end" | "error", listener: (chunk?: unknown) => void) => void;
};

type ResponseLike = {
  status: (statusCode: number) => ResponseLike;
  json: (payload: unknown) => void;
  end: () => void;
};

async function readRequestBody(request: RequestLike): Promise<unknown> {
  if (request.body !== undefined && request.body !== null && request.body !== "") {
    if (typeof request.body === "string") {
      return request.body.length > 0 ? JSON.parse(request.body) : {};
    }

    return request.body;
  }

  if (typeof request.on !== "function") {
    return {};
  }

  return new Promise((resolve, reject) => {
    let rawBody = "";
    const decoder = new TextDecoder();

    request.on("data", (chunk) => {
      if (typeof chunk === "string") {
        rawBody += chunk;
        return;
      }

      if (chunk instanceof Uint8Array) {
        rawBody += decoder.decode(chunk, { stream: true });
      }
    });

    request.on("end", () => {
      const trimmedBody = rawBody.trim();

      if (trimmedBody.length === 0) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(trimmedBody));
      } catch (error) {
        reject(error);
      }
    });

    request.on("error", (error) => {
      reject(error);
    });
  });
}

export default async function handler(request: RequestLike, response: ResponseLike) {
  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }

  if (request.method !== "POST") {
    response.status(405).json({
      ok: false,
      message: "Method not allowed.",
    });
    return;
  }

  try {
    const payload = await readRequestBody(request);
    const validation = validateContactPayload(payload);

    if (!validation.ok) {
      response.status(422).json({
        ok: false,
        message: validation.message ?? "Invalid request body.",
      });
      return;
    }

    response.status(200).json({
      ok: true,
      message: buildContactSuccessMessage(payload),
    });
  } catch {
    response.status(400).json({
      ok: false,
      message: "Invalid request body.",
    });
  }
}
