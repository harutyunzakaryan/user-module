import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();

    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang);
        navigate(`/${lang}/home`);
    };

    return (
        <div>
            <h1>{t('welcome')}</h1>
            <button onClick={() => handleLanguageChange('ru')}>RU</button>
            <button onClick={() => handleLanguageChange('en')}>EN</button>
            <button onClick={() => handleLanguageChange('am')}>AM</button>
        </div>
    );
};

export default Home;
