import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'react-toastify/dist/ReactToastify.css';
import { GAuthContextProvider } from './authContext/GAuthContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GAuthContextProvider>
      <App />
    </GAuthContextProvider>
  </StrictMode>,
)
