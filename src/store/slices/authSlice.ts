import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUser, fetchAuthToken } from '../../api/clientApi';

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_image: string;
    is_private: boolean;
    completeness?: number;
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
    has_driving_license?: boolean;
    ready_to_relocate?: boolean;
    accepts_business_trips?: boolean;
    current_location?: string;
    residential_address?: string;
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
    can_start?: string;
}

interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    maxCompleteness?: number;
    loading: boolean;
    error: string | null;
    token: string | null; // Add token to AuthState
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
    token: localStorage.getItem('authToken') || null, // Initialize token from localStorage
};

// Async thunk for loading user
type LoadUserResponse = {
    user: User;
    completeness?: number;
    completness?: number;
    maxCompleteness?: number;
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
            return response.access_token.token; // Assuming the API returns { access_token: { token: '...' } }
        } catch (err: any) {
            return rejectWithValue(err.message || 'Failed to fetch token');
        }
    },
);

console.log('auth slice');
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
                state.user = action.payload.user;
                state.maxCompleteness = action.payload.maxCompleteness as number | undefined;
                state.isAuthenticated = true;
                state.loading = false;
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
