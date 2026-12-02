import {GetObjectCommand,type S3Client} from "@aws-sdk/client-s3";
import {mediaS3Client} from "@/lib/media/adapter";
import {s3Configuration} from "@/lib/media/config";
export interface BlogImageRecord {mimeType:string;bytes?:unknown;storageDriver?:string;storageKey?:string;bucket?:string;generatorProjectId?:string;generatorJobId:string}
const maxBytes=10_000_000;
export async function readBlogImage(media:BlogImageRecord,dependencies:{configuration?:typeof s3Configuration;client?:()=>S3Client}={}):Promise<Buffer>{
 if(media.storageDriver!=="s3"){
  const value=media.bytes as {buffer?:unknown}|undefined;
  const bytes=Buffer.isBuffer(value)?value:value?.buffer;
  if(!Buffer.isBuffer(bytes)||!bytes.length||bytes.length>maxBytes)throw new Error("Image is unavailable");
  return bytes;
 }
 const config=(dependencies.configuration||s3Configuration)();
 const project=media.generatorProjectId||"",job=media.generatorJobId;
 const prefix=config.prefix+"/blog-images/generator/"+project+"/"+job+"/";
 if(!/^[a-zA-Z0-9-]+$/.test(project)||!/^[a-zA-Z0-9-]+$/.test(job)||media.bucket!==config.bucket||!media.storageKey?.startsWith(prefix)||!/^[a-zA-Z0-9/_-]+\.(?:png|jpeg|webp)$/.test(media.storageKey)||media.storageKey.includes(".."))throw new Error("Image is unavailable");
 const result=await (dependencies.client||mediaS3Client)().send(new GetObjectCommand({Bucket:config.bucket,Key:media.storageKey}),{abortSignal:AbortSignal.timeout(20_000)});
 if(!result.Body||(result.ContentLength&&result.ContentLength>maxBytes))throw new Error("Image is unavailable");
 const chunks:Buffer[]=[];let total=0;
 for await(const chunk of result.Body as AsyncIterable<Uint8Array>){
  const bytes=Buffer.from(chunk);total+=bytes.length;
  if(total>maxBytes)throw new Error("Image exceeds delivery size bounds");
  chunks.push(bytes);
 }
 if(!total)throw new Error("Image is unavailable");
 return Buffer.concat(chunks,total);
}
