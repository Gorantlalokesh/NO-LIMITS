import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App'; // App.tsx will be resolved by TypeScript/CRA

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);
