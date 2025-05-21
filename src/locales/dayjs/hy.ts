import dayjs from 'dayjs';
import { CustomDayjsLocale } from '../../types/api';

const locale: CustomDayjsLocale = {
    name: 'hy',
    months: 'Հունվար_Փետրվար_Մարտ_Ապրիլ_Մայիս_Հունիս_Հուլիս_Օգոստոս_Սեպտեմբեր_Հոկտեմբեր_Նոյեմբեր_Դեկտեմբեր'.split('_'),
    monthsShort: 'Հնվ_Փետ_Մար_Ապր_Մայ_Հնս_Հլս_Օգս_Սեպ_Հոկ_Նոյ_Դեկ'.split('_'),
    weekdays: 'Կիրակի_Երկուշաբթի_Երեքշաբթի_Չորեքշաբթի_Հինգշաբթի_Ուրբաթ_Շաբաթ'.split('_'),
    weekdaysShort: 'Կրկ_Երկ_Երք_Չոր_Հնգ_Ուր_Շբթ'.split('_'),
    weekdaysMin: 'Կրկ_Երկ_Երք_Չոր_Հնգ_Ուր_Շբթ'.split('_'),
    ordinal: (n: number) => `${n}`,
    formats: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd, D MMMM YYYY HH:mm'
    },
    relativeTime: {
        future: '%s հետո',
        past: '%s առաջ',
        s: 'վայրկյաններ',
        m: 'րոպե',
        mm: '%d րոպե',
        h: 'ժամ',
        hh: '%d ժամ',
        d: 'օր',
        dd: '%d օր',
        M: 'ամիս',
        MM: '%d ամիս',
        y: 'տարի',
        yy: '%d տարի'
    }
};

dayjs.locale(locale, null, true);
