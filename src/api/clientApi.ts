import { useApi } from './baseApi';

type Params = Record<string, string | number | boolean | undefined | number[]>;

export const useClientApi = () => {
    const { get, del, put, post } = useApi();

    return {
        getUser: (params?: Params) =>
            get('user?expand=langInfo,skillData,knowledgeData,referenceData', params),
        getApplicant: (params?: Params) => get('applicant', params),
        removeApplicant: (id: number) => del(`applicant/${id}`),
        removeBulkApplicant: (ids: number[]) => post('applicant/bulk-delete', { ids }),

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
        removeBulkFollows: (ids: number[]) => post('follows/bulk-delete', { ids }),
        updateFollows: (params?: Params) => put(`follows/${params.id}`, params),
        createFollows: (params?: Params) => post(`follows`, params),

        getCompanies: (params?: Params) => get('inputs?type=companies', params),
        getNotifications: (params?: Params) => get('messages', params),
        removeNotifications: (id: number) => del(`messages/${id}`),
        removeBulkNotifications: (ids: number[]) => post('messages/bulk-delete', { ids }),
        getCategories: (params?: Params) => get('categories', params),
        getSkills: (params?: Params) => get('inputs?type=skills', params),

        getWorkExperience: (params?: Params) => get('work-experiences', params),
        logOut: () => post('auths/logout'),
        deactivateProfile: (params?: Params) => post('user/deactivate-profile', params),

        changeEmail: (params?: Params) => post('user/change-email', params),

        changeActiveSearch: (params?: Params) => put('user/change-active-search', params),
        changePassword: (params?: Params) => post('user/change-password', params),
        changeCommunicationLanguage: (params?: Params) =>
            post('user/change-communication-language', params),

        hideCompanies: (params: { companies: number[] }) =>
            post<unknown, { companies: number[] }>('user/hide-companies', params),
        changeProfilePrivancySettings: (params?: Params) =>
            post('user/profile-privancy-settings', params),
        
        updateUserInfo: (params?: Params) =>
            put('user', params),
    };
};
