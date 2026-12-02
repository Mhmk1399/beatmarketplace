import assert from "node:assert/strict";
import {test} from "node:test";
import {Readable} from "node:stream";
import type {S3Client} from "@aws-sdk/client-s3";
import {readBlogImage,type BlogImageRecord} from "../lib/blog/storage";
const configuration=()=>({provider:"S3" as const,bucket:"test-bucket",prefix:"beatmarket",region:"us-east-1",endpoint:"https://storage.example.test",accessKeyId:"test-key",secretAccessKey:"test-secret",forcePathStyle:true});
test("blog image gateway reads only the configured bucket and owning article's object prefix",async()=>{
 const media:BlogImageRecord={mimeType:"image/webp",storageDriver:"s3",bucket:"test-bucket",generatorProjectId:"project-1",generatorJobId:"job-1",storageKey:"beatmarket/blog-images/generator/project-1/job-1/image-1.webp"};
 let calls=0;
 const client=()=>({async send(command:{input:{Bucket:string;Key:string}}){calls++;assert.equal(command.input.Bucket,"test-bucket");assert.equal(command.input.Key,media.storageKey);return {Body:Readable.from([Buffer.from("image-bytes")]),ContentLength:11};}} as unknown as S3Client);
 assert.equal((await readBlogImage(media,{configuration,client})).toString(),"image-bytes");
 await assert.rejects(readBlogImage({...media,bucket:"other-bucket"},{configuration,client}),/unavailable/);
 await assert.rejects(readBlogImage({...media,storageKey:"beatmarket/blog-images/generator/project-1/other-job/image-1.webp"},{configuration,client}),/unavailable/);
 await assert.rejects(readBlogImage({...media,storageKey:"beatmarket/../../master.wav"},{configuration,client}),/unavailable/);
 assert.equal(calls,1);
});
test("existing MongoDB blog images remain readable and oversized object responses are rejected",async()=>{
 assert.equal((await readBlogImage({mimeType:"image/webp",generatorJobId:"job",bytes:Buffer.from("image")})).toString(),"image");
 const media:BlogImageRecord={mimeType:"image/webp",storageDriver:"s3",bucket:"test-bucket",generatorProjectId:"project-1",generatorJobId:"job-1",storageKey:"beatmarket/blog-images/generator/project-1/job-1/image.webp"};
 await assert.rejects(readBlogImage(media,{configuration,client:()=>({async send(){return {ContentLength:10_000_001,Body:Readable.from([])};}} as unknown as S3Client)}),/unavailable/);
});
