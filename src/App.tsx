import React from 'react';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Layout from './components/layout/Layout';
import AppRoutes from './routes/AppRoutes';
import {ModalProvider} from './context/ModalContext';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <ModalProvider>
                <Routes>
                    <Route path="/:lang/*" element={
                        <Layout>
                            <AppRoutes/>
                        </Layout>
                    }/>
                    <Route path="*" element={<Navigate to="/en/home" replace/>}/>
                </Routes>
            </ModalProvider>
        </BrowserRouter>
    );
};

export default App;
