import { renderToStaticMarkup } from 'react-dom/server';
import { App } from './page';
export const renderHome = () => renderToStaticMarkup(<App/>);
