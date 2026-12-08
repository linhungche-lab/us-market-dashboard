import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});
const page=fs.readFileSync('page.html','utf8');const api=fs.readFileSync('worker/api.mjs','utf8').replaceAll('export async function','async function');
fs.writeFileSync('dist/server/index.js',api+'\nconst page='+JSON.stringify(page)+';\nexport default {async fetch(request){if(new URL(request.url).pathname.startsWith("/api/"))return api(request);return new Response(page,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})}};');
