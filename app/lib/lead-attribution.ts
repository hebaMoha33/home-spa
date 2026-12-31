"use client";
type Click = {kind:"gclid"|"gbraid"|"wbraid";id:string};
const key="home-spa-ad-click";
export function captureAdClick(): Click|null {
  if(typeof window==="undefined") return null;
  try {
    const params=new URLSearchParams(window.location.search);
    for(const kind of ["gclid","gbraid","wbraid"] as const){
      const id=params.get(kind);
      if(id && /^[A-Za-z0-9_-]{1,300}$/.test(id)){
        const click={kind,id};sessionStorage.setItem(key,JSON.stringify(click));return click;
      }
    }
    const raw=sessionStorage.getItem(key);
    if(!raw)return null;
    const click=JSON.parse(raw);
    if(["gclid","gbraid","wbraid"].includes(click.kind)&&typeof click.id==="string"&&/^[A-Za-z0-9_-]{1,300}$/.test(click.id))return click as Click;
  }catch{}
  return null;
}
