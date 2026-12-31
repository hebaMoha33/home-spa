import type {Metadata} from "next";
import {redirect} from "next/navigation";
import {isAdmin} from "../../lib/admin-auth";
import LeadsPanel from "./LeadsPanel";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"متابعة العملاء والتحويلات | هوم سبا",robots:{index:false,follow:false}};
export default async function LeadsPage(){
  if(!await isAdmin())redirect("/admin");
  return <LeadsPanel/>;
}
