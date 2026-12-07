import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// APP - componente
//createroot - Cria ali oque vai mostrar na tela 
// rendeiza na tela 

createRoot(document.getElementById('root')).render(
    <App />
)
