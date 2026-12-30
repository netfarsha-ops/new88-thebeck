import { getStore } from "@netlify/blobs";

const STORE_NAME = "paito-88new-store";
const DATA_KEY = "latest-paito";

export default async (req, context) => {
  const store = getStore(STORE_NAME);

  if (req.method === "GET") {
    const existing = await store.get(DATA_KEY, { type: "json" });
    if (!existing) {
      return new Response(JSON.stringify({ empty: true }), {
        status: 200,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
      });
    }
    return new Response(JSON.stringify(existing), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  }

  if (req.method === "POST" || req.method === "PUT") {
    try {
      const body = await req.json();
      if (!body || !Array.isArray(body.data) || body.data.length !== 7) {
        return new Response(JSON.stringify({ error: "Invalid payload" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }
      await store.setJSON(DATA_KEY, body);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: "Failed to save" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};
