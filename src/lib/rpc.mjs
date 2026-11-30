export function resolveRpcUrl(value, label) {
  if (value == null || value.trim() === "") return undefined;
  let url;
  try { url = new URL(value.trim()); } catch { throw new Error(`Invalid RPC URL for ${label}`); }
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (!(url.protocol === "https:" || (url.protocol === "http:" && local)) || url.username || url.password || url.hash) {
    throw new Error(`Invalid RPC URL for ${label}`);
  }
  return url.href;
}
