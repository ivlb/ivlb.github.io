import logo from '@vlb/brand/assets/vlb-icon.svg';
// Original approved-for-draft copy, imported from saved Identity v1.0 package.
const pages=import.meta.glob('./pages/*.html',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
export const routes=['home','about','privacy','terms','contact'] as const;
export type Route=typeof routes[number];
export type Lang='zh'|'en';
export function getPage(route:Route,lang:Lang){
 const html=pages[`./pages/${route}.${lang}.html`];
 if(!html)throw Error('Missing identity page');
 const body=html.match(/<body>([\s\S]*?)<\/body>/i)?.[1];
 const title=html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
 if(!body||!title)throw Error('Invalid identity page');
 return {title,body:body.replaceAll('/identity-assets/mark.svg',logo)};
}
export function IdentityPage({route,lang}:{route:Route;lang:Lang}){
 // Content is local immutable source, not interpolated visitor data.
 return <div dangerouslySetInnerHTML={{__html:getPage(route,lang).body}}/>;
}
export function routeFromURL(path:string):Route|undefined{
 const name=path==='/'?'home':path.replace(/^\//,'').replace(/\/$/,'');
 return routes.find(r=>r===name && (r!=='home'||path==='/'));
}
