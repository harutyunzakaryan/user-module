import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CookiesProvider } from 'react-cookie'
import Layout from './components/Layout';
import AppRoutes from './routes/AppRoutes';
import NotFound from './pages/notFound/NotFound';
import ScrollToTop from './components/ScrollToTop';
import { ModalProvider } from './context/ModalContext';
import { ThemeProvider, useThemeMode } from './context/ThemeContext';
import { LayoutProvider } from './context/LayoutContext';
import { ConfigProvider, App as AntApp } from '@hkarapetyan/react-component';
import '@hkarapetyan/react-component/dist/esm/index.css';
import './global.css';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { loadUser } from './store/slices/authSlice';
import ProfileTypeModal from './components/ProfileTypeModal';

const AppWithTheme: React.FC = () => {
    const { algorithm } = useThemeMode();
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    const [profileType, setProfileType] = useState<string | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        dispatch(loadUser());
    }, [dispatch]);

    useEffect(() => {
        const hasShownProfileTypeModal = localStorage.getItem('hasShownProfileTypeModal');

        if (!hasShownProfileTypeModal) {
            if ((user && user.cv_lang_id === null) || user === null) {
                setModalOpen(true);
                localStorage.setItem('hasShownProfileTypeModal', 'true');
            } else {
                setModalOpen(false);
            }
        } else if (user && user.cv_lang_id === null && hasShownProfileTypeModal === 'false') {
            setModalOpen(true);
            localStorage.setItem('hasShownProfileTypeModal', 'true');
        } else {
            setModalOpen(false);
        }
    }, [user]);

    const handleSelect = (key: string) => {
        setProfileType(key);
    };
    const handleClose = () => {
        setModalOpen(false);
        localStorage.setItem('hasShownProfileTypeModal', 'true');
    };

    return (
        <ConfigProvider algorithm={algorithm}>
            <AntApp>
                <ProfileTypeModal
                    open={modalOpen}
                    onClose={handleClose}
                    onSelect={handleSelect}
                    selectedKey={profileType}
                />
                <BrowserRouter>
                    <ScrollToTop />
                    <LayoutProvider>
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
                                <Route path="/" element={<Navigate to="/en/user" replace />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </ModalProvider>
                    </LayoutProvider>
                </BrowserRouter>
            </AntApp>
        </ConfigProvider>
    );
};

const App: React.FC = () => {
    return (
        <CookiesProvider>
            <ThemeProvider>
                <AppWithTheme />
            </ThemeProvider>
        </CookiesProvider>
    );
};

export default App;
