import React from 'react';
import {useTranslation} from "react-i18next";

const MatchingJobs: React.FC = () => {
    const { t } = useTranslation();
    return <h2>{t('matchingJobs')}</h2>
};

export default MatchingJobs;
