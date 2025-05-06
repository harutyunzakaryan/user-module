import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';




const Home: React.FC = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();

    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang);
        navigate(`/${lang}/user`);
    };

    useEffect(() => {
      fetch('http://api.staff.loc/v4/user?expand=langInfo,skillData,knowledgeData,referenceData', { credentials: 'include' })
        .then(r => r.json())
        .then(console.log);
    }, [])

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
