import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import setLocalStrorage from "./utils/localStorage";

setLocalStrorage(); // ✅ CALL ONCE

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
        <AuthProvider>
          <App/>
        </AuthProvider>
      
  </StrictMode>
)

