import React from 'react';              // 📦 Bibliothèque React (nécessaire pour JSX)
import ReactDOM from 'react-dom/client';// 🌐 API pour injecter React dans le DOM
import App from './App.jsx';            // 🧩 Ton composant principal
import './index.css';                   // 🎨 Styles globaux

// 🎯 Trouve l'élément <div id="root"> dans index.html
const rootElement = document.getElementById('root');

// 🏗️ Crée un "root" React (API moderne React 18)
const root = ReactDOM.createRoot(rootElement);

// ▶️ Affiche ton application dans le navigateur
root.render(
  <React.StrictMode>                    
    <App />
  </React.StrictMode>
);