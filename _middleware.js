// MedLibrary MVP — shared login protection for all pages and files.
// Cloudflare Pages > Settings > Variables and Secrets:
// add KUTUBXONA_USER and KUTUBXONA_PASS as encrypted secrets.
function unauthorized() {
  return new Response("MedLibrary: login va parolni kiriting.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="MedLibrary", charset="UTF-8"' }
  });
}
export async function onRequest(context) {
  const expectedUser = context.env.KUTUBXONA_USER;
  const expectedPass = context.env.KUTUBXONA_PASS;
  if (!expectedUser || !expectedPass) {
    return new Response("MedLibrary hali administrator tomonidan sozlanmagan.", { status: 503 });
  }
  const header = context.request.headers.get("Authorization") || "";
  if (!header.startsWith("Basic ")) return unauthorized();
  let decoded;
  try { decoded = atob(header.slice(6)); } catch { return unauthorized(); }
  const split = decoded.indexOf(":");
  if (split < 0) return unauthorized();
  if (decoded.slice(0, split) !== expectedUser || decoded.slice(split + 1) !== expectedPass) return unauthorized();
  return context.next();
}
