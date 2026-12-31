"use client";
import { useEffect } from "react";
import { captureAdClick } from "../lib/lead-attribution";
export default function LeadAttribution(){
  useEffect(()=>{captureAdClick();},[]);
  return null;
}
