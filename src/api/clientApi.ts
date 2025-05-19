
import { useApi } from './baseApi';

export const useClientApi = () => {
    const { get, post, del } = useApi();

    return {
        getFollows: (params?: any) => get('follows', params),
        getUser: (params?: any) => get('user', params),
        getApplicant: (params?: any) => get('applicant', params),
        removeApplicant: (id: number) => del(`applicant/${id}`),

        getTrainings: (params?: any) => get('trainings/get-matching?expand=companyInfo,dataInfo,currencyInfo,city', params),
        getMatchingJob: (params?: any) => get('jobs/get-matching', params),
        getLikedTrainings : (params?: any) => get('likes?expand=companyInfo,dataInfo,currencyInfo,city', params),
        removeLikedTrainings: (id: number) => del(`likes/${id}`),
    };
};
