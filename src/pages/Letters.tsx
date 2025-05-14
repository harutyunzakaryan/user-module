import React from 'react';
import {useTranslation} from "react-i18next";

const Letters: React.FC = ()=> {
    const { t } = useTranslation();
    return <h2>{t('myCoverLetters')}</h2>
};


export default Letters;
