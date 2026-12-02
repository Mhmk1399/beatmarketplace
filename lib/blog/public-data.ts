import "server-only";
import {cache} from "react";
import {normalizedBlogSlug} from "./slug";
import {connectToDatabase} from "@/lib/db";
export interface PublishedBlog {
 _id:{toString():string};slug:string;
 content:{topic?:string;compiledHtml?:string;headings?:Array<{id:string;level:number;text:string}>};
 seo:{seoTitle?:string;seoDescription?:string;author?:string;publishDate?:Date|string;tags?:string[]};
 media?:{featuredImage?:string;mediaLibrary?:Array<{url:string;alt?:string;caption?:string}>};
 readingTime?:number;wordCount?:number;createdAt?:Date|string;updatedAt?:Date|string;
}
export function publishedBlogFilter(now=new Date()){
 return {status:"published","seo.publishDate":{$lte:now}};
}
export const getPublishedBlog=cache(async(slug:string):Promise<PublishedBlog|null>=>{
 const normalized=normalizedBlogSlug(slug);
 if(!normalized)return null;
 const connection=await connectToDatabase();
 return connection.connection.db!.collection<PublishedBlog>("blogs").findOne({...publishedBlogFilter(),slug:normalized},{projection:{content:1,seo:1,media:1,slug:1,readingTime:1,wordCount:1,createdAt:1,updatedAt:1}});
});
export async function getPublishedBlogs():Promise<PublishedBlog[]>{
 const connection=await connectToDatabase();
 return connection.connection.db!.collection<PublishedBlog>("blogs").find(publishedBlogFilter(),{projection:{slug:1,"content.topic":1,seo:1,media:1,readingTime:1,wordCount:1,createdAt:1,updatedAt:1}}).sort({"seo.publishDate":-1,_id:-1}).limit(100).toArray();
}
