import { Routes, Route, useParams, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import HomePage from '../pages/Home';
import AboutPage from '../pages/About';

const supportedLanguages = ['en', 'ru', 'am'];

const AppRoutes: React.FC = () => {
    const { lang } = useParams();
    const { i18n } = useTranslation();

    useEffect(() => {
        if (lang && supportedLanguages.includes(lang)) {
            i18n.changeLanguage(lang);
        }
    }, [lang]);

    if (!lang || !supportedLanguages.includes(lang)) {
        return <Navigate to="/en/home" replace />;
    }

    return (
        <Routes>
            <Route path="user" element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to={`/${lang}/home`} />} />
        </Routes>
    );
};

export default AppRoutes;
