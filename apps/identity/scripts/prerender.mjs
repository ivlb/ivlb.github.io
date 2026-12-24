import {readFile,writeFile,readdir,unlink} from 'node:fs/promises';
import {routes,icon,render} from '../.ssr/server.js';
const dist=new URL('../dist/',import.meta.url);
const template=await readFile(new URL('index.html',dist),'utf8');
// Reuse Vite generated CSS; static pages are public and intentionally need no JS.
// SSR icon is inlined by Vite as a data URL (small approved SVG).
const noScript=template.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g,'');
for(const route of routes)for(const lang of ['zh','en']){
 const {title,html}=render(route,lang);
 const page=noScript.replace(/<html lang="[^"]*">/,'<html lang="'+(lang==='en'?'en':'zh-CN')+'">').replace(/<title>.*?<\/title>/,'<title>'+title+'</title>').replace('</head>','<link rel="icon" href="'+icon+'"></head>').replace('<div id="root"></div>','<div id="root">'+html+'</div>');
 await writeFile(new URL(route+'.'+lang+'.html',dist),page);
}
await writeFile(new URL('index.html',dist),await readFile(new URL('home.zh.html',dist),'utf8'));
const assets=new URL('identity-assets/',dist);
for(const file of await readdir(assets))if(file.endsWith('.js'))await unlink(new URL(file,assets));
