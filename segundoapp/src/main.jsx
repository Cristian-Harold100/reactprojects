// import
import React from "react"
import App from "./App.jsx"
import { createRoot } from "react-dom/client"
import './index.css'


// metodo
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> 
  </React.StrictMode>
)