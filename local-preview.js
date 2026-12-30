// 手元での確認用。Cloudflare と同じ順番（ファイル → プログラム）で返す。
// Cloudflare には公開されない。
import worker from "./src/index.js";

// 古い Deno には Response.json がないので補う（Cloudflare には最初からある）
Response.json ??= (data, init = {}) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: { "Content-Type": "application/json", ...init.headers },
  });

async function handle(request) {
  try {
    const { pathname } = new URL(request.url);
    if (pathname === "/" || pathname === "/index.html") {
      const html = await Deno.readTextFile(new URL("./public/index.html", import.meta.url));
      return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    return await worker.fetch(request);
  } catch (error) {
    console.error(error);
    return new Response("Internal Server Error", { status: 500 });
  }
}

async function serve(connection) {
  try {
    for await (const { request, respondWith } of Deno.serveHttp(connection)) {
      await respondWith(handle(request));
    }
  } catch {
    // ブラウザが途中で接続を閉じただけなので、何もしない
  }
}

for await (const connection of Deno.listen({ hostname: "127.0.0.1", port: 8787 })) {
  serve(connection);
}
