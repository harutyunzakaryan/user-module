import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AppRoutes from './routes/AppRoutes';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/:lang/*" element={
                    <Layout>
                        <AppRoutes />
                    </Layout>
                } />
                <Route path="*" element={<Navigate to="/en/home" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
