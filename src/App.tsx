import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AppRoutes from './routes/AppRoutes';
import { ModalProvider } from './context/ModalContext';
import { ThemeProvider, useThemeMode } from './context/ThemeContext';
import { ConfigProvider, App as AntApp } from '@hkarapetyan/react-component';
import '@hkarapetyan/react-component/dist/esm/index.css';
import './global.css'

const AppWithTheme: React.FC = () => {
    const { algorithm } = useThemeMode();

    return (
        <ConfigProvider algorithm={algorithm}>
            <AntApp>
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
            </AntApp>
        </ConfigProvider>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AppWithTheme />
        </ThemeProvider>
    );
};

export default App;
