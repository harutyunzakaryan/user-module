
import { useApi } from './baseApi';

export const useClientApi = () => {
    const { get, post, del } = useApi();

    return {
        getFollows: (params?: any) => get('follows', params),
        // getUser: (data: any) => post('user', data),
        getApplicant: (params?: any) => get('applicant', params),
        removeApplicant: (id: number) => del(`applicant/${id}`),
    };
};
