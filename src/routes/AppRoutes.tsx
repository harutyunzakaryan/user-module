import { Routes, Route, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { routeList } from './routeList';
import NotFound from '../pages/NotFound/NotFound';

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
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
