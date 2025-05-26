import dayjs from 'dayjs';
import '../locales/dayjs/hy';
import '../locales/dayjs/ru';
import { useTranslation } from 'react-i18next';

export const useFormattedDate = () => {
    const { i18n } = useTranslation();

    return (dateString: string): string | null => {
        if (!dateString) {
            return null;
        }
        return dayjs(dateString)
            .locale(i18n.language === 'am' ? 'hy' : i18n.language)
            .format('DD MMM YYYY');
    };
};
