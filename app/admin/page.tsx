import type {Metadata} from "next";
import AdminPanel from "./AdminPanel";
import {isAdmin} from "../lib/admin-auth";
import {authConfigured} from "../lib/db";
export const metadata:Metadata={title:"إدارة هوم سبا",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default async function AdminPage(){
  return <AdminPanel configured={authConfigured} authenticated={await isAdmin()}/>;
}
