export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "Shorch Web Play",
        timestamp: new Date().toISOString(),
        hostname: url.hostname
      }, {
        headers: { "Cache-Control": "no-store" }
      });
    }

    if (url.pathname === "/api/diagnostics" && request.method === "GET") {
      const ua = request.headers.get("User-Agent") || "";
      const isIOS = /iPad|iPhone|iPod/.test(ua) ||
        (/Macintosh/.test(ua) && request.headers.get("Touch-Events") === "1");
      return Response.json({
        ok: true,
        userAgent: ua,
        platformHint: isIOS ? "iOS/iPadOS (heuristic)" : "Other/unknown",
        note: "This endpoint reports browser request metadata only; it does not test Roblox authentication or game-join APIs."
      }, {
        headers: { "Cache-Control": "no-store" }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
