import { useApi } from './baseApi';

type Params = Record<string, string | number | boolean | undefined>;

export const useClientApi = () => {
    const { get, del } = useApi();

    return {
        getFollows: (params?: Params) => get('follows', params),
        getUser: (params?: Params) => get('user', params),
        getApplicant: (params?: Params) => get('applicant', params),
        removeApplicant: (id: number) => del(`applicant/${id}`),

        getTrainings: (params?: Params) =>
            get('trainings/get-matching?expand=companyInfo,dataInfo,currencyInfo,city', params),
        getMatchingJob: (params?: Params) => get('jobs/get-matching', params),
        getLikedTrainings: (params?: Params) =>
            get('likes?expand=companyInfo,dataInfo,currencyInfo,city', params),
        removeLikedTrainings: (id: number) => del(`likes/${id}`),
    };
};
