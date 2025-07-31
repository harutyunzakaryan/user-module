export interface JobResponseItem {
    id: number | string;
    company_title: string;
    job_title: string;
    slug: string;
    deadline: string;
    company_image: string;
    user_action?: string;
    isActive?: boolean;
    image?: string;
    actionTitle?: string;
    savedJobId: string;
    created_at: string;
    title?: string;
    job_status?: number;
    job_slug?: string;
}
export interface JobItem {
    id: number | string;
    savedJobId: string;
    company: string;
    jobTitle: string;
    deadline: string;
    feature_image: string;
    image?: string;
    slug: string;
    userAction?: string;
    isActive?: boolean;
    actionTitle?: string;
    title?: string;
    company_title?: string;
    like_id?: number;
    company_id?: number;
    user_action?: number;
    job_status?: boolean;
    created_at?: string;
    job_slug?: string;
}

export interface TrainingResponseItem {
    id: string | number;
    dataInfo: {
        title: string;
        description: string;
        slug: string;
    };
    companyInfo: {
        title: string;
        company_type?: number;
        package_id?: number;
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
    like_id?: number;
}

export interface TrainingItem {
    id: string;
    company: string;
    jobTitle: string;
    shortDescription: string;
    fullDescription: string;
    companyInfo: {
        title: string;
        company_type: number;
        package_id?: number;
    };
    status: string;
    date: string;
    date_on_request: boolean;
    is_free: boolean;
    deadline: string;
    feature_image: string;
    city: string;
    slug: string;
    training_type_id: number;
    fee: string;
    currencyInfoName: string;
    like_id: number;
    package_id?: number;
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
