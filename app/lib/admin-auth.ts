import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { authConfigured } from "./db";
export const COOKIE = "home_spa_admin";
const emailAllowed=(email: unknown)=>typeof email==="string" && email.toLowerCase()===process.env.ADMIN_EMAIL?.trim().toLowerCase();
export async function login(email:string,password:string) {
  if (!authConfigured || !emailAllowed(email)) return null;
  const response=await fetch(process.env.SUPABASE_URL!.replace(/\/$/,"")+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:process.env.SUPABASE_ANON_KEY!,"Content-Type":"application/json"},body:JSON.stringify({email,password}),cache:"no-store",signal:AbortSignal.timeout(10000)});
  if (!response.ok) return null;
  const data=await response.json();
  if (!emailAllowed(data.user?.email) || typeof data.access_token!=="string") return null;
  return {token:data.access_token,expires:Math.max(1,Math.min(Number(data.expires_in)||3600,3600))};
}
export async function isAdmin() {
  if (!authConfigured) return false;
  const token=(await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  try {
    const response=await fetch(process.env.SUPABASE_URL!.replace(/\/$/,"")+"/auth/v1/user",{headers:{apikey:process.env.SUPABASE_ANON_KEY!,Authorization:"Bearer "+token},cache:"no-store",signal:AbortSignal.timeout(8000)});
    return response.ok && emailAllowed((await response.json()).email);
  } catch {return false;}
}
export function sameOrigin(req:NextRequest) {
  try {const origin=new URL(req.headers.get("origin")||""); return origin.origin===req.nextUrl.origin || (origin.host===req.headers.get("host") && (origin.protocol==="https:" || (origin.protocol==="http:" && process.env.NODE_ENV!=="production")));} catch {return false;}
}
