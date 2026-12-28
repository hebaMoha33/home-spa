import { NextRequest, NextResponse } from "next/server";
import { COOKIE, login, sameOrigin } from "../../../lib/admin-auth";
import { authConfigured } from "../../../lib/db";
export const runtime="nodejs";
export async function POST(req:NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({message:"طلب غير صالح"},{status:403});
  if (!authConfigured) return NextResponse.json({message:"لم يكتمل ربط قاعدة البيانات وحساب الإدارة."},{status:503});
  try {
    const data=await req.json();
    if (typeof data.email!=="string"||typeof data.password!=="string"||data.email.length>254||data.password.length>200) return NextResponse.json({message:"بيانات غير صحيحة"},{status:400});
    const session=await login(data.email.trim(),data.password);
    if (!session) return NextResponse.json({message:"بيانات الدخول غير صحيحة"},{status:401});
    const res=NextResponse.json({success:true});
    res.cookies.set(COOKIE,session.token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:session.expires});
    return res;
  } catch {return NextResponse.json({message:"تعذر تسجيل الدخول الآن"},{status:503});}
}
export async function DELETE(req:NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({message:"طلب غير صالح"},{status:403});
  const response=NextResponse.json({success:true});
  response.cookies.set(COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:0});
  return response;
}
