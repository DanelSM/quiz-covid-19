import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import BuscadorConGrafico from './components/BuscadorConGrafico'
import './App.css';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BuscadorConGrafico />
  </React.StrictMode>
);

reportWebVitals();
