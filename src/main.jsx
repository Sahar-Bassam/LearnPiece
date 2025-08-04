//THIS IS THE ENTRY POINT OF MY REACT APP
//WHERE REACT IS RENDERED INTO THE DOM

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(

    <App />
  
)
