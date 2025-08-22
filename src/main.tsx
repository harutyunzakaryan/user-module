import React from 'react';
import ReactDOM from 'react-dom/client';
import { CookiesProvider } from 'react-cookie';
import { Provider } from 'react-redux';
import { AuthProvider } from './context/AuthContext';
import store from './store/store';
import App from './App';
import './conf/i18n';
import { getToken } from './store/slices/authSlice';
// import 'antd/dist/reset.css';

store.dispatch(getToken());
const root = ReactDOM.createRoot(document.getElementById('root')!);

import { Buffer } from 'buffer';

window.Buffer = Buffer;

root.render(
    <CookiesProvider>
        <Provider store={store}>
            <AuthProvider>
                <App />
            </AuthProvider>
        </Provider>
    </CookiesProvider>,
);
