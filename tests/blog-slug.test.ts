import assert from "node:assert/strict";
import test from "node:test";
import {normalizedBlogSlug} from "../lib/blog/slug";
test("Persian article links resolve identically for encoded page and decoded metadata params",()=>{
 const slug="تماس-با-پشتیبانی-پیش-از-خرید-بیت";
 assert.equal(normalizedBlogSlug(slug),slug);
 assert.equal(normalizedBlogSlug(encodeURIComponent(slug)),slug);
 assert.equal(normalizedBlogSlug("راهنمای-بیت‌های-حرفه‌ای"),"راهنمای-بیت‌های-حرفه‌ای");
 assert.equal(normalizedBlogSlug("راهنمای-مجوزِ-بیت"),"راهنمای-مجوزِ-بیت");
 assert.equal(normalizedBlogSlug("music-licensing-101"),"music-licensing-101");
});
test("slug normalization rejects unsafe segments, malformed encoding and double encoding",()=>{
 for(const value of ["","%","%E0%A4%A","../admin","a/b","a%2fb","%252f","%252e%252e","<script>","a?x=1","a#x","a".repeat(121),"%".repeat(1441)])assert.equal(normalizedBlogSlug(value),null,value);
});
