import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ScoreProvider } from './contexts/ScoreContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ScoreProvider>
        <App />
      </ScoreProvider>
    </HashRouter>
  </React.StrictMode>
);
