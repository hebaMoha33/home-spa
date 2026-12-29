import { createCipheriv, createECDH, createPrivateKey, generateKeyPairSync, hkdfSync, randomBytes, sign } from "node:crypto";
import { db } from "./db";

type Keys = { public_key: string; private_jwk: import("node:crypto").JsonWebKey };
export type Device = { endpoint: string; p256dh: string; auth: string };
const enc = (s: string | Buffer) => (typeof s === "string" ? Buffer.from(s) : s).toString("base64url");
const decode = (s: string) => Buffer.from(s, "base64url");
export function validEndpoint(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const u = new URL(value), h = u.hostname;
    return u.protocol === "https:" && !u.username && !u.password && !u.port && !u.hash &&
      (h === "fcm.googleapis.com" || h === "web.push.apple.com" || h.endsWith(".push.apple.com") ||
       h === "updates.push.services.mozilla.com" || h.endsWith(".push.services.mozilla.com") ||
       h === "notify.windows.com" || h.endsWith(".notify.windows.com"));
  } catch { return false; }
}
export function parseDevice(value: unknown): Device | null {
  if (!value || typeof value !== "object") return null;
  const v = value as {endpoint?: unknown; keys?: {p256dh?: unknown; auth?: unknown}};
  if (!validEndpoint(v.endpoint) || typeof v.keys?.p256dh !== "string" || typeof v.keys?.auth !== "string") return null;
  const {p256dh, auth} = v.keys;
  if (!/^[A-Za-z0-9_-]{87}$/.test(p256dh) || !/^[A-Za-z0-9_-]{22}$/.test(auth)) return null;
  try { const e = createECDH("prime256v1"); e.generateKeys(); e.computeSecret(decode(p256dh)); } catch { return null; }
  return {endpoint:v.endpoint,p256dh,auth};
}
async function getKeys(create = false): Promise<Keys | null> {
  const rows = await db<Keys[]>("admin_push_config","id=eq.true&select=public_key,private_jwk");
  if (rows[0]) return rows[0];
  if (!create) return null;
  const {privateKey,publicKey} = generateKeyPairSync("ec",{namedCurve:"prime256v1"});
  const jwk = publicKey.export({format:"jwk"});
  const row = {id:true,public_key:enc(Buffer.concat([Buffer.from([4]),decode(jwk.x!),decode(jwk.y!)])),private_jwk:privateKey.export({format:"jwk"})};
  try { await db("admin_push_config","","POST",row); } catch { /* concurrent setup may have succeeded */ }
  const saved = await db<Keys[]>("admin_push_config","id=eq.true&select=public_key,private_jwk");
  if (!saved[0]) throw new Error("Push key setup failed");
  return saved[0];
}
export async function publicPushKey() { return (await getKeys(true))!.public_key; }
const query = (endpoint: string) => "endpoint=eq."+encodeURIComponent(endpoint);
export async function removeDevice(endpoint:string) { await db("admin_push_devices",query(endpoint),"DELETE"); }
export async function getDevice(endpoint:string) { return (await db<Device[]>("admin_push_devices",query(endpoint)+"&select=endpoint,p256dh,auth"))[0]; }
export async function saveDevice(device:Device) {
  if (await getDevice(device.endpoint)) await db("admin_push_devices",query(device.endpoint),"PATCH",device);
  else {
    try {await db("admin_push_devices","","POST",device);}
    catch {await db("admin_push_devices",query(device.endpoint),"PATCH",device);}
  }
  if (!await getDevice(device.endpoint)) throw new Error("Subscription not saved");
}
const hkdf = (key:Buffer,salt:Buffer,info:Buffer,length:number) => Buffer.from(hkdfSync("sha256",key,salt,info,length));
// RFC 8291: encrypt each message with a fresh ephemeral P-256 key and salt.
export function encryptPush(device: Device, payload: string): ArrayBuffer {
  const receiver = decode(device.p256dh), secret = decode(device.auth);
  const e = createECDH("prime256v1"), sender = e.generateKeys(), shared = e.computeSecret(receiver);
  const ikm=hkdf(shared,secret,Buffer.concat([Buffer.from("WebPush: info\0"),receiver,sender]),32);
  const salt=randomBytes(16), key=hkdf(ikm,salt,Buffer.from("Content-Encoding: aes128gcm\0"),16);
  const nonce=hkdf(ikm,salt,Buffer.from("Content-Encoding: nonce\0"),12);
  const cipher=createCipheriv("aes-128-gcm",key,nonce);
  const record=Buffer.concat([cipher.update(Buffer.concat([Buffer.from(payload),Buffer.from([2])])),cipher.final(),cipher.getAuthTag()]);
  const header=Buffer.alloc(21); salt.copy(header);header.writeUInt32BE(4096,16);header[20]=sender.length;
  return Uint8Array.from(Buffer.concat([header,sender,record])).buffer;
}
async function send(device:Device,keys:Keys,test=false) {
  if (!validEndpoint(device.endpoint)) return false;
  const aud=new URL(device.endpoint).origin;
  const token=enc(JSON.stringify({typ:"JWT",alg:"ES256"}))+"."+enc(JSON.stringify({aud,exp:Math.floor(Date.now()/1000)+3600,sub:"mailto:"+process.env.ADMIN_EMAIL}));
  const signature=sign("sha256",Buffer.from(token),{key:createPrivateKey({key:keys.private_jwk,format:"jwk"}),dsaEncoding:"ieee-p1363"});
  const payload=JSON.stringify({title:"إدارة هوم سبا",body:test?"هذا تنبيه تجريبي من لوحة الإدارة.":"وصل طلب حجز جديد. افتحي لوحة الإدارة لمراجعته."});
  const response=await fetch(device.endpoint,{method:"POST",redirect:"error",headers:{
    Authorization:"vapid t="+token+"."+enc(signature)+", k="+keys.public_key,
    "Content-Encoding":"aes128gcm","Content-Type":"application/octet-stream",TTL:"86400",Urgency:"high"
  },body:encryptPush(device,payload),signal:AbortSignal.timeout(6500)});
  if (response.status===404||response.status===410) await removeDevice(device.endpoint);
  return response.ok;
}
export async function testPush(endpoint:string) {
  const [device,keys]=await Promise.all([getDevice(endpoint),getKeys()]);
  return !!(device&&keys&&await send(device,keys,true));
}
export async function notifyNewBooking() {
  try {
    const devices=await db<Device[]>("admin_push_devices","select=endpoint,p256dh,auth&order=created_at.desc&limit=50");
    if (!devices.length) return;
    const keys=await getKeys(); if(!keys)return;
    const results=await Promise.allSettled(devices.map(d=>send(d,keys)));
    if(results.some(r=>r.status==="rejected"||!r.value)) console.warn("Some booking push notifications were not accepted");
  } catch { console.warn("Booking push notifications unavailable"); }
}
