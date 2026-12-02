import sanitizeHtml from "sanitize-html";
import {load} from "cheerio";
import {configuredAppOrigin} from "@/lib/config";
export function blogOrigin(){return new URL(process.env.BLOG_SITE_URL||configuredAppOrigin()?.origin||"http://localhost:3000").origin;}
export function blogCanonical(slug?:string){return new URL(slug?"/blog/"+encodeURIComponent(slug):"/blog",blogOrigin()).href;}
export function blogImageSource(source:string){
 try{
  const url=new URL(source,blogOrigin());
  if(url.origin===blogOrigin()&&/^\/api\/blog\/media\/[a-f0-9]{24}$/i.test(url.pathname)&&!url.search&&!url.hash&&!url.username&&!url.password)return url.pathname;
 }catch{}
 return "";
}
export function renderPublishedBlogHtml(html:string){
 const clean=sanitizeHtml(html,{
  allowedTags:[...sanitizeHtml.defaults.allowedTags,"section","figure","figcaption","img"],
  allowedAttributes:{a:["href","title"],h2:["id"],h3:["id"],h4:["id"],h5:["id"],h6:["id"],section:["id"],div:["id"],img:["src","alt","width","height","loading","decoding"]},
  allowedSchemes:["http","https","mailto"],allowProtocolRelative:false,
  transformTags:{img:(tagName,attribs)=>({tagName,attribs:{...attribs,src:blogImageSource(attribs.src||""),loading:"lazy",decoding:"async"}})},
  exclusiveFilter:frame=>frame.tag==="img"&&!frame.attribs.src,
 });
 const $=load(clean,{},false);$("h1").remove();
 if (/[\u0600-\u06ff]/u.test($.text())) {
  $("h2").each((_,element)=>{if($(element).text().trim()==="Frequently asked questions")$(element).text("پرسش‌های متداول");});
  $("figcaption").each((_,element)=>{const caption=$(element).text();if(caption.startsWith("Illustration: "))$(element).text(caption.slice(14));});
 }
 $("h2,h3,h4,h5,h6").each((index,element)=>{const id=$(element).attr("id");if(!id||!/^[a-zA-Z0-9_-]+$/.test(id))$(element).attr("id","section-"+(index+1));});
 return $.html();
}
