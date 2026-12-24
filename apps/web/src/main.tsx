import { createRoot } from 'react-dom/client';
import '@vlb/brand/tokens.css';
import './style.css';
import { App } from './page';
createRoot(document.getElementById('root')!).render(<App/>);
