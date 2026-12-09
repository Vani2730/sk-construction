import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import App from './App'
import './styles.css'
createRoot(document.getElementById('root')).render(
  <BrowserRouter><LanguageProvider><App /></LanguageProvider></BrowserRouter>)
