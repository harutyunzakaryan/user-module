
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Home: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div>
            <h1>{t('welcome')}</h1>
        </div>
    );
};

export default Home;
