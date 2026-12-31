import {NextRequest,NextResponse} from "next/server";
import {db,dbConfigured} from "../../lib/db";
import {sameOrigin} from "../../lib/admin-auth";
export const runtime="nodejs";
export async function POST(req:NextRequest){
  if(process.env.VERCEL_ENV!=="production"||!dbConfigured)return new NextResponse(null,{status:204});
  if(!sameOrigin(req))return new NextResponse(null,{status:403});
  try{
    const raw=await req.text();
    if(raw.length>300)return new NextResponse(null,{status:400});
    const {id,channel}=JSON.parse(raw);
    if(typeof id!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)||!["whatsapp","phone"].includes(channel))return new NextResponse(null,{status:400});
    await db("contact_clicks","","POST",{id,channel});
    return new NextResponse(null,{status:204});
  }catch{return new NextResponse(null,{status:400});}
}
