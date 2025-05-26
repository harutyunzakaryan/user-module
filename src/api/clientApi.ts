import { useApi } from './baseApi';

type Params = Record<string, string | number | boolean | undefined>;

export const useClientApi = () => {
    const { get, del, put } = useApi();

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
        removeLikedJobs: (id: number) => del(`likes/${id}`),
        getSavedJob: (params?: Params) => get('saved-jobs', params),
        removeSavedJob: (id: number) => del(`saved-jobs/${id}`),
        getInvitationJob: (params?: Params) => get('job-invites', params),

        updateInvitationJobAction: (params?: Params) => put(`job-invites/${params.id}`, params),
        removeInvitationJob: (id: number) => del(`job-invites/${id}`),
    };
};
