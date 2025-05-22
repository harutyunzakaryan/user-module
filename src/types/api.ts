export interface TrainingResponseItem {
    id: string | number;
    dataInfo: {
        title: string;
        description: string;
        slug: string;
    };
    companyInfo: {
        title: string;
    };
    status_title: string;
    date: string;
    deadline: string;
    feature_image: string;
    city?: {
        name: string;
    };
    date_on_request: boolean;
    training_type_id: number;
    is_free: boolean;
    fee: string;
    currencyInfo?: {
        name: string;
    };
}

export type CustomDayjsLocale = {
  name: string;
  weekdays: string[];
  months: string[];
  weekdaysShort?: string[];
  weekdaysMin?: string[];
  monthsShort?: string[];
  weekStart?: number;
  formats: {
    LT: string;
    LTS: string;
    L: string;
    LL: string;
    LLL: string;
    LLLL: string;
  };
  relativeTime: {
    future: string;
    past: string;
    s: string;
    m: string;
    mm: string;
    h: string;
    hh: string;
    d: string;
    dd: string;
    M: string;
    MM: string;
    y: string;
    yy: string;
  };
  ordinal?: (n: number) => string;
};
