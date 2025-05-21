import React from 'react';
import {useTranslation} from "react-i18next";
import {useThemeToken} from "../../hooks/useThemeToken";
import Heading from "../../components/Heading";

const LikedJobs: React.FC = () => {
    const {t} = useTranslation();
    const token = useThemeToken();

    return <div style={{background: token.colorBgBase}}>
        <Heading>{t('likedJobs')}</Heading>
    </div>
};

export default LikedJobs;
