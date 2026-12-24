import {renderToStaticMarkup} from 'react-dom/server';
import {IdentityPage,getPage,routes,type Lang,type Route} from './page';
import icon from '@vlb/brand/assets/vlb-icon.svg';
export {routes,icon};
export function render(route:Route,lang:Lang){
 return {title:getPage(route,lang).title,html:renderToStaticMarkup(<IdentityPage route={route} lang={lang}/>)};
}
