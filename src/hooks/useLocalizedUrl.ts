import { useTranslation } from 'react-i18next';

export const useLocalizedUrl = () => {
    const { i18n } = useTranslation();
    const baseUrl = import.meta.env.VITE_BASE_URL;

    const getExternalUrl = (path: string): string => {
        return `${baseUrl}/${i18n.language}/${path}`;
    };

    const getInternalUrl = (path: string): string => {
        return `/${i18n.language}/user/${path}`;
    };

    return { getExternalUrl,  getInternalUrl};
};
