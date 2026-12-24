export const dynamic="force-dynamic";
const allowed=["calendar.jo","calendar.visitjordan.com","jordan.platinumlist.net","calendar.scoopempire.com","tripletjo.com","www.jitex-me.com","atndr.com"];
const attrs=(tag:string, key:string)=>tag.match(new RegExp(key+"\\s*=\\s*[\"']([^\"']+)[\"']","i"))?.[1];
export async function GET(req:Request){
 try{
 const u=new URL(new URL(req.url).searchParams.get("url")||"");
 if(u.protocol!=="https:"||!allowed.includes(u.hostname)||u.username||u.password)throw Error("Unsupported source");
 const r=await fetch(u,{redirect:"manual",headers:{"User-Agent":"JoNetwork public event preview"},signal:AbortSignal.timeout(5000)});
 if(!r.ok)throw Error("Unavailable");
 const html=(await r.text()).slice(0,500000);
 let image="";
 for(const m of html.matchAll(/<meta\b[^>]*>/gi)){
 const tag=m[0];if(["og:image","twitter:image","og:image:secure_url"].includes(attrs(tag,"(?:property|name)")||"")){image=attrs(tag,"content")||"";if(image)break}
 }
 if(!image)for(const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{const data=JSON.parse(m[1]);const items=Array.isArray(data)?data:data["@graph"]||[data];const event=items.find((x:any)=>String(x["@type"]).includes("Event"));const i=event?.image;image=Array.isArray(i)?i[0]:typeof i==="string"?i:i?.url;if(image)break}catch{}}
 if(!image&&u.hostname==="calendar.jo"){const tag=html.match(/<img[^>]+(?:Uploads\/Events|uploads\/events)[^>]*>/i)?.[0];image=tag?attrs(tag,"src")||"":""}
 if(!image)throw Error("No image");const dest=new URL(image.replace(/&amp;/g,"&"),u);if(dest.protocol!=="https:"||dest.username||dest.password)throw Error("Invalid image");
 return Response.redirect(dest.toString(),302)
 }catch{return new Response(null,{status:404,headers:{"Cache-Control":"public,max-age=3600"}})}
}
