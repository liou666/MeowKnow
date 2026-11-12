import { env } from "cloudflare:workers";

// Workers Static Assets does not serve byte ranges. Safari needs them for MP4 playback.
// This handler is restricted to the bundled demo (under 6 MiB), not arbitrary uploads.
export async function serveDemoVideo(request: Request): Promise<Response> {
  const forwarded = new Request(request.url, { method: "GET", headers: request.headers });
  forwarded.headers.delete("Range");
  forwarded.headers.delete("If-Range");
  const asset = await env.ASSETS.fetch(forwarded);
  if (!asset.ok) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const range = request.headers.get("Range");
  const ifRange = request.headers.get("If-Range");
  if (!range || (ifRange && ifRange !== asset.headers.get("ETag"))) {
    if (request.method === "HEAD") await asset.body?.cancel();
    return new Response(request.method === "HEAD" ? null : asset.body, { headers });
  }

  // A single bounded, bundled file can be sliced without buffering an unbounded response.
  const data = await asset.arrayBuffer();
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  // RFC 9110 permits ignoring malformed or multipart Range headers.
  if (!match || (!match[1] && !match[2])) {
    return new Response(request.method === "HEAD" ? null : data, { headers });
  }
  const start = match[1] ? Number(match[1]) : Math.max(0, data.byteLength - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), data.byteLength - 1) : data.byteLength - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= data.byteLength) {
    headers.set("Content-Range", `bytes */${data.byteLength}`);
    headers.set("Content-Length", "0");
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${data.byteLength}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(request.method === "HEAD" ? null : data.slice(start, end + 1), { status: 206, headers });
}
