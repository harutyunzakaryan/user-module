import React from 'react';
import {useTranslation} from "react-i18next";

const ProfileSettings: React.FC = ()=> {
    const { t } = useTranslation();
    return <h2>{t('profileSettings')}</h2>
};

export default ProfileSettings;
