import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './experience-journal.css'
import './skills-compact.css'
import './components/hello-voice.css'
import './components/email-letter.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
