import React from 'react';
import {useTranslation} from "react-i18next";

const SavedJobs: React.FC = () => {
    const { t } = useTranslation();
    return <h2>{t('savedJobs')}</h2>
};

export default SavedJobs;
