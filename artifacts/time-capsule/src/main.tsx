import { createRoot } from 'react-dom/client';

import App from './App';

import './index.css';

// Force dark mode globally — the app uses a deep navy dark theme
document.documentElement.classList.add('dark');

createRoot(document.getElementById('root')!).render(<App />);
