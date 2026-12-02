import {NextResponse} from "next/server";
import {Types} from "mongoose";
import {connectToDatabase} from "@/lib/db";
import {readBlogImage,type BlogImageRecord} from "@/lib/blog/storage";
import {publishedBlogFilter} from "@/lib/blog/public-data";
export const runtime="nodejs";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 const missing=()=>new NextResponse(null,{status:404,headers:{"Cache-Control":"private, no-store"}});
 if(!/^[a-f0-9]{24}$/i.test(id))return missing();
 const connection=await connectToDatabase(),db=connection.connection.db!;
 const media=await db.collection("blog_media").findOne({_id:new Types.ObjectId(id)});
 if(!media||!["image/png","image/jpeg","image/webp"].includes(media.mimeType)||!media.generatorJobId)return missing();
 const owner=await db.collection("blogs").findOne({...publishedBlogFilter(),generatorJobId:media.generatorJobId,"media.mediaLibrary.url":{$regex:"/api/blog/media/"+id+"$"}},{projection:{_id:1}});
 if(!owner)return missing();
 let bytes:Buffer;
 try{bytes=await readBlogImage(media as unknown as BlogImageRecord);}catch{return new NextResponse(null,{status:502,headers:{"Cache-Control":"private, no-store"}});}
 return new NextResponse(new Uint8Array(bytes),{headers:{"Content-Type":media.mimeType,"Content-Length":String(bytes.length),"X-Content-Type-Options":"nosniff","Cache-Control":"public, max-age=300"}});
}
