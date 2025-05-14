import React from 'react';
import {useTranslation} from "react-i18next";

const LikedJobs: React.FC = () => {
    const { t } = useTranslation();
    return <h2>{t('likedJobs')}</h2>
};

export default LikedJobs;
