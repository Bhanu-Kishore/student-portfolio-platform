import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { UserProvider } from './context/UserContext.jsx'; // New: Import the UserProvider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* New: Wrap the entire app with the UserProvider */}
    <UserProvider>
      <App />
    </UserProvider>
  </React.StrictMode>,
)