import type {Metadata} from "next";
import AdminPanel from "./AdminPanel";
import {isAdmin} from "../lib/admin-auth";
import {authConfigured} from "../lib/db";
export const metadata:Metadata={title:"إدارة هوم سبا",robots:{index:false,follow:false},manifest:"/admin/manifest.webmanifest",appleWebApp:{capable:true,title:"إدارة هوم سبا",statusBarStyle:"default"},icons:{apple:[{url:"/admin/apple-touch-icon.png",sizes:"180x180"}]}};
export const dynamic="force-dynamic";
export default async function AdminPage(){
  const authenticated=await isAdmin();
  return <AdminPanel configured={authConfigured} authenticated={authenticated}/>;
}
