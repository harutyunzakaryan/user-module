import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUser, fetchAuthToken } from '../../api/clientApi';

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_image: string;
    is_private: boolean;
    auth_key?: string;
    struct_id: string;
    hidden_companies?: Array<{
        id: number;
        title: {
            ru: string;
            en: string;
            am: string;
        };
    }>;
    preferred_language_id?: number;
    summary?: string;
    hobbies?: string;
    additional_info?: string;
    active_search?: boolean;
    personal_skills?: any;
    video_url?: string;
    upload_video_text?: string;
    skills?: any;
    languages?: any;
    phone?: string;
    age?: string;
    job_type?: string;
    start_date?: string;
    driving_license?: number;
    ready_to_relocate?: number;
    ready_for_business_trips?: number;
    address?: string;
    current_address?: string;
    salary?: string;
    salary_currency?: number;
    headline?: string;
    twitter_profile?: string;
    instagram_profile?: string;
    facebook_profile?: string;
    linkedin_profile?: string;
    vkontakte_profile?: string;
    youtube_profile?: string;
    user_city_id?: number;
    current_city_id?: number;
    can_start?: string;
    cv_lang_id?: number | null;
    completeness?: number;
    max_completeness?: number;
    profile_completeness?: number;
    maxCompleteness?: number;
    gender?: string;
    birth_date?: string;
}

interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    loading: boolean;
    error: string | null;
    token: string | null;
    maxCompleteness: number;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
    token: localStorage.getItem('authToken') || null,
    maxCompleteness: 0,
};

type LoadUserResponse = {
    user: User;
    maxCompleteness: number;
    [key: string]: unknown;
};

export const loadUser = createAsyncThunk<LoadUserResponse, void, { rejectValue: string }>(
    'auth/loadUser',
    async (_, { rejectWithValue }) => {
        try {
            const response = (await fetchUser()) as LoadUserResponse;
            return response;
        } catch (err: any) {
            return rejectWithValue(err.message || 'Failed to load user');
        }
    },
);

// Async thunk for fetching token
export const getToken = createAsyncThunk<string, void, { rejectValue: string }>(
    'auth/getToken',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetchAuthToken();
            return response.access_token.token;
        } catch (err: any) {
            return rejectWithValue(err.message || 'Failed to fetch token');
        }
    },
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<User>) {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
        logout(state) {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('authToken'); // Remove token from localStorage on logout
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loadUser.fulfilled, (state, action: PayloadAction<LoadUserResponse>) => {
                state.user = {
                    ...action.payload.user,
                    personal_skills: action.payload.user.personal_skills,
                    skills: action.payload.user.skills,
                    languages: action.payload.user.languages,
                };
                state.isAuthenticated = true;
                state.loading = false;
                state.maxCompleteness = action.payload.maxCompleteness; // Update maxCompleteness
            })
            .addCase(loadUser.rejected, (state, action) => {
                state.user = null;
                state.isAuthenticated = false;
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(getToken.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getToken.fulfilled, (state, action: PayloadAction<string>) => {
                state.token = action.payload;
                localStorage.setItem('authToken', action.payload); // Store token in localStorage
                state.loading = false;
            })
            .addCase(getToken.rejected, (state, action) => {
                state.token = null;
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
export { User };
