import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


export function Header() {
  return (
    <header className="header">
      <div className="overlay">
        <h1 className="logo">LANEFOTOGRAFIAS</h1>
      </div>
    </header>
  );
}

export function AlbumCard({ title, cover, onClick }) {
  return (
    <div className="album-card" onClick={onClick}>
      <img src={cover} alt={title} />
      <p>{title}</p>
    </div>
  );
}


reportWebVitals();
