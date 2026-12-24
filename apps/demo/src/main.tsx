import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import '@vlb/brand/tokens.css';
import logo from '@vlb/brand/assets/vlb-logo-dark.svg';
import icon from '@vlb/brand/assets/vlb-icon.svg';
import template from './shell.html?raw';
import { mountDemo } from './mock.js';
import './legacy.css';

// Migration boundary: legacy validated virtual API preserved as a browser-only adapter.
// The static shell is trusted source, never visitor input. No React state updates mutate it.
function Demo(){
 const mounted=useRef(false);
 useEffect(()=>{if(!mounted.current){mounted.current=true;mountDemo();}},[]);
 return <div dangerouslySetInnerHTML={{__html:template.replace('__VLB_LOGO__',logo)}}/>;
}
const f=document.createElement('link');f.rel='icon';f.href=icon;document.head.append(f);
createRoot(document.getElementById('root')!).render(<Demo/>);
