import FAQClient from "./FAQClient";
import {db,dbConfigured} from "../lib/db";
import {defaultQuestions,type Question} from "../lib/content-types";
export default async function FAQ(){
  let questions=defaultQuestions;
  if(dbConfigured){try{questions=await db<Question[]>("faqs","select=id,question,answer,category,position,visible&visible=eq.true&order=position.asc,id.asc");}catch{questions=[];}}
  return <FAQClient questions={questions}/>;
}
