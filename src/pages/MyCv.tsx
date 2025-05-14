import React from 'react';
import {useTranslation} from "react-i18next";

const MyCv: React.FC = () => {
    const { t } = useTranslation();
    return <h2>{t('myCv')}</h2>
};

export default MyCv;
