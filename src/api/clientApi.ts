import { useApi } from './baseApi';

type BaseParams = Record<string, string | number | boolean>;

export const useClientApi = () => {
    const { get, getWithHeaders, del, put, post } = useApi();

    return {
        getUser: (params?: BaseParams) =>
            get('user?expand=langInfo,skillData,knowledgeData,referenceData', params),
        getApplicant: (params?: BaseParams) => get('applicant', params),
        removeApplicant: (id: number) => del(`applicant/${id}`),
        removeBulkApplicant: (ids: number[]) => post('applicant/bulk-delete', { ids }),

        getTrainings: (params?: BaseParams) =>
            get('trainings/get-matching?expand=companyInfo,dataInfo,currencyInfo,city', params),
        getMatchingJob: (params?: BaseParams) => get('jobs/get-matching', params),
        getLikedTrainings: (params?: BaseParams) =>
            get('likes?expand=companyInfo,dataInfo,currencyInfo,city', params),
        removeLikedTrainings: (id: number) => del(`likes/${id}`),
        removeLikedJobs: (id: number) => del(`likes/${id}`),
        getSavedJob: (params?: BaseParams) => get('saved-jobs', params),
        removeSavedJob: (id: number) => del(`saved-jobs/${id}`),
        getInvitationJob: (params?: BaseParams) => get('job-invites', params),

        updateInvitationJobAction: (params: BaseParams & { id: number }) =>
            put(`job-invites/${params.id}`, params),
        removeInvitationJob: (id: number) => del(`job-invites/${id}`),

        getCoverLetters: (params?: BaseParams) => get('cover-letters', params),
        removeCoverLetters: (id: number) => del(`cover-letters/${id}`),
        updateCoverLetters: (params: BaseParams & { id: number }) =>
            put(`cover-letters/${params.id}`, params),
        createCoverLetters: (params: BaseParams) => post(`cover-letters`, params),

        getFollows: (params?: BaseParams) => get('follows?expand=category,skill,company', params),
        removeFollows: (id: number) => del(`follows/${id}`),
        removeBulkFollows: (ids: number[]) => post('follows/bulk-delete', { ids }),
        updateFollows: (params: BaseParams & { id: number }) => put(`follows/${params.id}`, params),
        createFollows: (params: BaseParams) => post(`follows`, params),

        getCities: (id: number) => get(`cities/${id}`),
        getCountries: (params?: BaseParams) => get('inputs?type=countries', params),
        getCompanies: (params?: BaseParams) => get('inputs?type=companies', params),
        getLanguages: (params?: BaseParams) => get('inputs?type=languages', params),
        getNotifications: (params?: BaseParams) => get('messages/notifications', params),
        getNotificationsWithHeaders: (params?: BaseParams) =>
            getWithHeaders('messages/notifications', params),
        removeNotifications: (id: number) => del(`messages/delete-one/${id}`),
        removeBulkNotifications: (ids: number[]) => post('messages/bulk-delete', { ids }),
        getCategories: (params?: BaseParams) => get('categories', params),
        getSkills: (params?: BaseParams) => get('inputs?type=skills', params),

        getWorkExperience: (params?: BaseParams) => get('work-experiences', params),
        createWorkExperience: (params: BaseParams) => post('work-experiences', params),
        updateWorkExperience: (params: BaseParams & { id: number }) =>
            put(`work-experiences/${params.id}`, params),
        deleteWorkExperience: (id: number) => del(`work-experiences/${id}`),

        getVolunteer: (params?: BaseParams) => get('work-experiences?isVolunteer=1', params),
        createVolunteer: (params: BaseParams) => post('work-experiences?isVolunteer=1', params),
        updateVolunteer: (params: BaseParams & { id: number }) =>
            put(`work-experiences/${params.id}`, params),
        deleteVolunteer: (id: number) => del(`work-experiences/${id}`),

        getEducation: (params?: BaseParams) => get('educations', params),
        createEducation: (params: BaseParams) => post('educations', params),
        updateEducation: (params: BaseParams & { id: number }) =>
            put(`educations/${params.id}`, params),
        deleteEducation: (id: number) => del(`educations/${id}`),

        getUserSkills: (params?: BaseParams) =>
            get(`user-skills?expand=skillData,knowledgeData&type=1`),
        getHardUserSkills: (params?: BaseParams) =>
            get(`user-skills?expand=skillData,knowledgeData&type=2`),
        updateUserSkills: (params: BaseParams & { id: number }) => post(`user-skills`, params),

        logOut: () => post('auths/logout'),
        deactivateProfile: (params?: BaseParams) => post('user/deactivate-profile', params),

        changeEmail: (params?: BaseParams) => post('user/change-email', params),

        changeActiveSearch: (params?: BaseParams) => put('user/change-active-search', params),
        changePassword: (params?: BaseParams) => post('user/change-password', params),
        changeCommunicationLanguage: (params?: BaseParams) =>
            post('user/change-communication-language', params),

        hideCompanies: (params: { companies: number[] }) =>
            post<unknown, { companies: number[] }>('user/hide-companies', params),
        changeProfilePrivancySettings: (params?: BaseParams) =>
            post('user/profile-privancy-settings', params),

        updateUserInfo: (params?: BaseParams) => put('user', params),
        notificationSeen: (id: number) => put(`messages/seen/${id}`),

        getReference: (params?: BaseParams) => get('user-references?expand=referenceData', params),
        createReference: (params: BaseParams) => post('user-references', params),
        updateReference: (params: BaseParams & { id: number }) =>
            put(`user-references/${params.id}`, params),
        deleteReference: (id: number) => del(`user-references/${id}`),
        saveCvLang: (params: BaseParams & { id: number }) =>
            put(`user/save-cv-lang`, params),
        

        getUserLanguages: (params?: BaseParams) => get('user-languages?expand=langInfo', params),
        createUserLanguage: (params: BaseParams) => post('user-languages', params),
        updateUserLanguage: (params: BaseParams & { id: number }) =>
            put(`user-languages/${params.id}`, params),
        deleteUserLanguage: (id: number) => del(`user-languages/${id}`),

        profileImage: (params: BaseParams) => post('profile-image', params),
        deleteProfileImage: () => del('profile-image'),
        addBulkSkills: (params: { type: number; data: { skill_id: number; knowledge_level_id: string }[] }) =>
            post('user-skills/bulk-insert', params),
        addBulkLang: (params: BaseParams) => post('user-languages/bulk-insert', params),
        setCommunications: (params: BaseParams) => post('user/communication', params),
        getCommunications: (params: BaseParams) => get('user/communication', params),

        requestNewSkill: (params: BaseParams) => post('user-skills/request', params),

        updatePersonal: (params: BaseParams & { id: number }) => put(`user/personal`, params),
        updateContact: (params: BaseParams & { id: number }) => put(`user/contact`, params),
        updateSupplemental: (params: BaseParams & { id: number }) =>
            put(`user/supplemental`, params),
        
        renderUserPdf: (type: number, color: string) =>
            get(`user-pdf/render?type=${type}&color=${encodeURIComponent(color)}`),
    };
};
// only because Redux thunks can’t use hooks
export async function fetchUser() {
    const baseUrl = `${import.meta.env.VITE_API_BASE_URL}en/v4`;
    const endpoint = 'user?expand=langInfo,skillData,knowledgeData,referenceData';
    const url = `${baseUrl}/${endpoint}`;
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            xapiversion: '5',
            ...(token ? { ReactAuthToken: `${token}` } : {}),
        },
    });
    if (!res.ok) {
        const error = await res.text();
        throw new Error(error || `HTTP ${res.status}`);
    }
    return res.json();
}
export async function fetchAuthToken() {
    const baseUrl = `${import.meta.env.VITE_API_BASE_URL}en/v4`;
    const endpoint = 'auths/get-token';
    const url = `${baseUrl}/${endpoint}`;
    const res = await fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            xapiversion: '5',
        },
    });
    if (!res.ok) {
        const error = await res.text();
        throw new Error(error || `HTTP ${res.status}`);
    }
    const data = await res.json();
    if (data.access_token && data.access_token.token) {
        localStorage.setItem('authToken', data.access_token.token);
    }
    return data;
}
