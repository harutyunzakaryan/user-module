import { Routes, Route, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { routeList } from './routeList';

const supportedLanguages = ['en', 'ru', 'am'];

const AppRoutes: React.FC = () => {
    const { lang } = useParams();
    const { i18n } = useTranslation();

    useEffect(() => {
        if (lang && supportedLanguages.includes(lang)) {
            i18n.changeLanguage(lang);
        }
    }, [lang]);

    return (
        <Routes>
            {routeList.map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
            ))}
        </Routes>
    );
};

export default AppRoutes;
