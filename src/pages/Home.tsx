import React from 'react';
import {useTranslation} from 'react-i18next';
import {useThemeToken} from "../hooks/useThemeToken";
import Heading from "../components/Heading";

const Home: React.FC = () => {
    const {t} = useTranslation();
    const token = useThemeToken();
    return (
        <div style={{background: token.colorBgBase}}>
            <Heading>{t('welcome')}</Heading>
        </div>
    );
};

export default Home;
