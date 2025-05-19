import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AppRoutes from './routes/AppRoutes';
import { ModalProvider } from './context/ModalContext';
import { ThemeProvider, useThemeMode } from './context/ThemeContext';
import { ConfigProvider } from '@hkarapetyan/react-component';

import './assets/css/core.css';

const AppWithTheme: React.FC = () => {
    const { algorithm } = useThemeMode();

    return (
        <ConfigProvider algorithm={algorithm}>
            <BrowserRouter>
                <ModalProvider>
                    <Routes>
                        <Route
                            path="/:lang/*"
                            element={
                                <Layout>
                                    <AppRoutes />
                                </Layout>
                            }
                        />
                        <Route path="*" element={<Navigate to="/en/home" replace />} />
                    </Routes>
                </ModalProvider>
            </BrowserRouter>
        </ConfigProvider>
    );
};

const App: React.FC = () => (
    <ThemeProvider>
        <AppWithTheme />
    </ThemeProvider>
);

export default App;
