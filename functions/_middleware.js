// Cloudflare Pages: teruskan /api dan /files ke backend, sehingga browser hanya bicara dengan domain CMS
// (cookie login tetap first-party). Isi variabel BACKEND_URL di Pages, mis. https://freakuensidb.vercel.app
// Di Vercel file ini tidak dipakai; di sana tugasnya dikerjakan vercel.json.
export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (!/^\/(api|files)(\/|$)/.test(url.pathname)) return next();
  if (!env.BACKEND_URL) return new Response('BACKEND_URL belum diatur di Cloudflare Pages', { status: 500 });

  const tujuan = new URL(url.pathname + url.search, env.BACKEND_URL);
  return fetch(new Request(tujuan, request), { redirect: 'manual' });
}
