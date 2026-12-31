// Server-only: do not import this module into a client component.
export const dbConfigured = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
export const authConfigured = Boolean(dbConfigured && process.env.SUPABASE_ANON_KEY && process.env.ADMIN_EMAIL);
export async function db<T>(table: "bookings" | "faqs" | "reviews" | "admin_push_config" | "admin_push_devices" | "contact_clicks", query = "", method = "GET", body?: unknown): Promise<T> {
  if (!dbConfigured) throw new Error("Database not configured");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const headers: Record<string,string> = {apikey:key,"Content-Type":"application/json",Prefer:"return=representation"};
  if (!key.startsWith("sb_secret_")) headers.Authorization = "Bearer "+key;
  const result = await fetch(process.env.SUPABASE_URL!.replace(/\/$/,"")+"/rest/v1/"+table+(query?"?"+query:""),{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:"no-store",signal:AbortSignal.timeout(10000)});
  if (!result.ok) throw new Error("Database request failed: "+result.status);
  return (result.status===204 ? undefined : await result.json()) as T;
}
export async function notifyTelegram(text: string): Promise<boolean> {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return false;
  try {
    const result=await fetch("https://api.telegram.org/bot"+process.env.TELEGRAM_BOT_TOKEN+"/sendMessage",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text}),signal:AbortSignal.timeout(7000)});
    return result.ok && (await result.json()).ok===true;
  } catch {return false;}
}
