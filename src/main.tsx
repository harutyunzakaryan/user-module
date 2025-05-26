import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import './conf/i18n';
// import 'antd/dist/reset.css';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
    <AuthProvider>
        <App />
    </AuthProvider>,
);
