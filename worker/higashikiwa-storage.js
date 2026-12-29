/**
 * higashikiwa-storage Worker（2026/12/30 安全対策版）
 * R2バケット(higashikiwa-50th)への保存・削除の窓口。
 *
 * PUT /<path>    … 新しいファイルの保存だけ。すでにあるファイルの差し替えはできない。
 *   ・フォト投稿（p_… / thumb_p_…）：だれでも可（公開は運営の承認後）
 *   ・選手名簿の写真（roster/…）  ：運営者、またはチーム専用リンクの鍵を持つ人
 *   ・それ以外（logo/ album/ info/ award/）：運営者だけ
 * DELETE /<path> … 運営者、投稿した本人、名簿を提出したチームだけ
 *
 * 運営者かどうか・鍵が正しいかは、Supabaseの関数 storage_check に問い合わせて決める。
 * 画像（JPEG・PNG・WebP）以外は受け取らない。中身の先頭を見て判定する。
 * 閲覧はこのWorkerを通らず、R2の公開URLを直接使う。
 * 必要な設定：R2バケットのバインディング名 STORAGE_BUCKET（今のまま変更しない）
 */
const ALLOWED_ORIGINS = ['https://star24kino66-byte.github.io'];
const SUPABASE_URL = 'https://imaaemmldqqjiealaqxc.supabase.co';
// 公開用の鍵（サイトのHTMLにも書かれているもので、秘密ではない）
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltYWFlbW1sZHFxamllYWxhcXhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyNDQxOTcsImV4cCI6MjA5NzgyMDE5N30.x0nk9yN-SG-eVDg8qbIl4yAvw2x0YMOpZ6J7B4zXJ08';

const PHOTO = /^(?:thumb_)?p_(\d{10,16})_[a-z0-9]{1,12}\.(?:jpg|webp|png)$/;
const ADMIN_PATH = /^(?:roster|logo|album|info|award)\/[A-Za-z0-9_]{1,80}\.(?:jpg|webp|png)$/;
const MAX_PUBLIC = 10 * 1024 * 1024;
const MAX_ADMIN = 15 * 1024 * 1024;

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Storage-Token',
    'Access-Control-Max-Age': '3600',
    'Vary': 'Origin',
  };
}

// 先頭の数バイトから画像の種類を判定する。画像でなければ null
function imageType(b) {
  if (b.length > 12) {
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
    if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
    if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
        b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return 'image/webp';
  }
  return null;
}

async function allowed(request, op, key) {
  const auth = request.headers.get('Authorization') || '';
  const token = request.headers.get('X-Storage-Token');
  if (!auth && !token) return false;
  const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/storage_check', {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: /^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(auth) ? auth : 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_op: op, p_path: key, p_token: token }),
  });
  if (res.status === 401) return false; // ログインの期限切れ
  if (!res.ok) throw new Error('確認できませんでした（' + res.status + '）');
  return (await res.json()) === true;
}

// 同じ回線からの大量投稿を抑える（10分間に200ファイルまで。目安としての制限）
const recent = new Map();
function tooMany(ip) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const r = recent.get(ip);
  if (!r || now - r.t > 600000) { recent.set(ip, { t: now, n: 1 }); return false; }
  return ++r.n > 200;
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request.headers.get('Origin') || '');
    const text = (message, status) => new Response(message, { status, headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8' } });
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'PUT' && request.method !== 'DELETE') return text('許可されていないメソッドです', 405);

    let key;
    try { key = decodeURIComponent(new URL(request.url).pathname.slice(1)); } catch (e) { return text('不正なパスです', 400); }
    const photo = key.match(PHOTO);
    if (!photo && !ADMIN_PATH.test(key)) return text('不正なパスです', 400);

    try {
      if (request.method === 'DELETE') {
        if (!(await allowed(request, 'delete', key))) return text('削除する権限がありません', 403);
        await env.STORAGE_BUCKET.delete(key);
        return json({ ok: true, key });
      }

      if (photo) {
        if (Math.abs(Date.now() - Number(photo[1])) > 2 * 86400000) return text('端末の日付と時刻が正しいか確認してください', 400);
        if (tooMany(request.headers.get('CF-Connecting-IP') || '')) return text('投稿が集中しています。少し待ってからお試しください', 429);
      } else if (!(await allowed(request, 'put', key))) {
        return text('保存する権限がありません。運営者はログインし直してください', 403);
      }
      const max = photo ? MAX_PUBLIC : MAX_ADMIN;
      if (Number(request.headers.get('Content-Length') || 0) > max) return text('画像が大きすぎます', 413);
      const body = await request.arrayBuffer();
      if (body.byteLength > max) return text('画像が大きすぎます', 413);
      const contentType = imageType(new Uint8Array(body, 0, Math.min(16, body.byteLength)));
      if (!contentType) return text('画像ファイルではありません', 415);

      const saved = await env.STORAGE_BUCKET.put(key, body, {
        httpMetadata: { contentType },
        onlyIf: new Headers({ 'If-None-Match': '*' }), // すでにあれば上書きしない
      });
      if (!saved) return text('同じ名前のファイルがすでにあります', 409);
      return json({ ok: true, key });
    } catch (err) {
      console.error(err);
      return text('保存先でエラーが起きました。少し待ってからお試しください', 500);
    }
  },
};
