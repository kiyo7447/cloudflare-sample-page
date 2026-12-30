// Cloudflare の拠点で動くプログラム（Workers）。
// public フォルダに同じ名前のファイルがあれば、そちらが先に返される。
// ここに来るのは、ファイルが見つからなかったアクセスだけ。

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/hello") {
      const time = new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });

      // request.cf には、アクセスを受けた拠点の情報が入る（NRT = 東京、KIX = 大阪）
      const place = request.cf?.colo ?? "不明";

      return Response.json(
        { time, place },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    return new Response("ページが見つかりません", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  },
};
