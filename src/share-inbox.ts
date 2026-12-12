export const INBOX='maoui-share-inbox-v1';export const inboxKey=(base:string)=>new URL(base+'shared-image',location.origin).href;
export async function takeSharedImage(){if(!('caches' in window))return null;const c=await caches.open(INBOX);const key=inboxKey(import.meta.env.BASE_URL);const r=await c.match(key);if(!r)return null;const b=await r.blob();await c.delete(key);return b;}
