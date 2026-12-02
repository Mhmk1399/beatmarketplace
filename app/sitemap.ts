import type {MetadataRoute} from "next";
import {getPublishedBlogs} from "@/lib/blog/public-data";
import {blogOrigin,blogCanonical} from "@/lib/blog/content";
export const dynamic="force-dynamic";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const pages=["","/marketplace","/producers","/moods","/instruments","/about","/contact","/blog"];
 const articles=await getPublishedBlogs();
 return [...pages.map(path=>({url:blogOrigin()+path,changeFrequency:"weekly" as const})),...articles.map(article=>({url:blogCanonical(article.slug),lastModified:new Date(article.updatedAt||article.seo.publishDate||article.createdAt!)}))];
}
