import React from 'react';
import {useTranslation} from "react-i18next";
import {useThemeToken} from "../hooks/useThemeToken";
import Heading from "../components/Heading";

const ProfileSettings: React.FC = ()=> {
    const { t } = useTranslation();
    const token = useThemeToken();

    return  <div style={{background: token.colorBgBase}}><Heading>{t('profileSettings')}</Heading></div>
};

export default ProfileSettings;
