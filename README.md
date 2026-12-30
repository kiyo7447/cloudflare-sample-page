# Cloudflare サンプルページ

Cloudflare Workersで、静的なページと簡単なAPIを1つにまとめて公開するサンプルです。ボタンを押すと、現在の時刻と、返事をしたCloudflareの拠点（東京や大阪など）を表示します。

## 構成

| ファイル | 内容 |
|---|---|
| `public/index.html` | 画面 |
| `src/index.js` | サーバー側のプログラム（Workers） |
| `wrangler.jsonc` | Cloudflareに公開するときの設定 |
| `local-preview.js` | Denoを使った手元での確認用（公開はされない） |

`public` に同じ名前のファイルがあればそれを返し、なければ `src/index.js` が応答します。

| URL | 応答 |
|---|---|
| `/` | 画面 |
| `/api/hello` | 時刻と拠点のJSON（例: `{"time":"2026/12/30 12:30:29","place":"NRT"}`） |
| そのほか | 404 |

`place` は空港コードで、`NRT` は東京、`KIX` は大阪です。

## 手元で動かす

Node.js 22.19以降が必要です。

```powershell
npm ci
npm run dev
```

表示されたURLをブラウザーで開きます。

Deno 1.xがあれば、npmを使わずに確認することもできます。Deno 2では動きません。

```powershell
deno run --allow-net=127.0.0.1:8787 --allow-read=. local-preview.js
```

`http://127.0.0.1:8787/` を開きます。この方法では、拠点は「不明」と表示されます。

## 公開する

Cloudflareのアカウントが必要です。初回は、ブラウザーでログインを求められます。

```powershell
npm run deploy
```

`https://renshu-page.<アカウント名>.workers.dev` で公開されます。名前を変えるときは、`wrangler.jsonc` の `name` を書き換えてください。
