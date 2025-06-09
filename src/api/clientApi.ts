import { useApi } from './baseApi';

type Params = Record<string, string | number | boolean | undefined>;

export const useClientApi = () => {
    const { get, del, put, post } = useApi();

    return {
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

        getCoverLetters: (params?: Params) => get('cover-letters', params),
        removeCoverLetters: (id: number) => del(`cover-letters/${id}`),
        updateCoverLetters: (params?: Params) => put(`cover-letters/${params.id}`, params),
        createCoverLetters: (params?: Params) => post(`cover-letters`, params),

        getFollows: (params?: Params) => get('follows?expand=category,skill,company', params),
        removeFollows: (id: number) => del(`follows/${id}`),
        updateFollows: (params?: Params) => put(`follows/${params.id}`, params),
        createFollows: (params?: Params) => post(`follows`, params),

        getCompanies: (params?: Params) => get('companies', params),
        getNotifications: (params?: Params) => get('messages', params),
        removeNotifications: (id: number) => del(`messages/${id}`),
        getCategories: (params?: Params) => get('categories', params),
        getSkills: (params?: Params) =>
            get('user-skills?expand=skillData,knowledgeData&type=2', params),
    };
};
