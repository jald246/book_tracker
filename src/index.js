import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ReactDOM from 'react-dom/client';

import AuthContextProvider from './components/pages/auth-context';
import './index.css'
import App from './App';

// Create a root for your application
const root = ReactDOM.createRoot(document.getElementById('root'));

// Initial render: Render the component to the root
root.render(
  <React.StrictMode>
        <AuthContextProvider>
          <App />
        </AuthContextProvider>
  </React.StrictMode>
);
