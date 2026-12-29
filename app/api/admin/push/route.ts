import {NextRequest,NextResponse} from "next/server";
import {isAdmin,sameOrigin} from "../../../lib/admin-auth";
import {getDevice,parseDevice,publicPushKey,removeDevice,saveDevice,testPush,validEndpoint} from "../../../lib/web-push";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}});
export async function GET(){
  if(!await isAdmin())return reply({message:"سجلي الدخول أولاً."},401);
  try{return reply({publicKey:await publicPushKey()});}catch{return reply({message:"تعذر إعداد التنبيهات."},503);}
}
export async function POST(req:NextRequest){
  if(!sameOrigin(req)||!await isAdmin())return reply({message:"سجلي الدخول أولاً."},403);
  try{
    const data=await req.json();
    if(data.action==="subscribe"){
      const device=parseDevice(data.subscription);
      if(!device)return reply({message:"هذا المتصفح غير مدعوم للاشتراك."},400);
      await saveDevice(device);return reply({success:true});
    }
    if(!validEndpoint(data.endpoint))return reply({message:"الاشتراك غير صالح."},400);
    if(data.action==="status")return reply({enabled:!!await getDevice(data.endpoint)});
    if(data.action==="unsubscribe"){await removeDevice(data.endpoint);return reply({success:true});}
    if(data.action==="test")return await testPush(data.endpoint)?reply({success:true}):reply({message:"لم يقبل مزود التنبيهات الرسالة. أعيدي تفعيل التنبيهات."},502);
    return reply({message:"طلب غير صحيح."},400);
  }catch{return reply({message:"تعذر إتمام طلب التنبيهات."},503);}
}
