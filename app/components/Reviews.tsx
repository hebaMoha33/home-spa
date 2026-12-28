import ReviewsClient from "./ReviewsClient";
import {db,dbConfigured} from "../lib/db";
import type {Review} from "../lib/content-types";
import {approvedReviews} from "../reviews/approved";
export default async function Reviews(){
  let reviews:Review[]=approvedReviews;
  if(dbConfigured){try{reviews=await db<Review[]>("reviews","select=id,name,rating,text&status=eq.approved&order=created_at.desc&limit=50");}catch{reviews=[];}}
  return <ReviewsClient approvedReviews={reviews}/>;
}
