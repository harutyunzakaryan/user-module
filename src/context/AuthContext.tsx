import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useClientApi } from '../api/clientApi';

interface User {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_image: string;
    is_private: boolean;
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

interface UserResponse {
    user: User;
}

interface AuthData {
    isAuthenticated: boolean;
    user: User | null;
}

interface AuthContextType {
    authData: AuthData;
    setAuthData: React.Dispatch<React.SetStateAction<AuthData>>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [authData, setAuthData] = useState<AuthData>({
        isAuthenticated: false,
        user: null,
    });

    const { getUser, fetchUserToken } = useClientApi();

    const loadUser = async () => {
        try {
            const response = (await getUser()) as UserResponse;
            setAuthData({
                isAuthenticated: true,
                user: {
                    ...response.user,
                    personal_skills: response.user.personal_skills,
                    skills: response.user.skills,
                    languages: response.user.languages,
                },
            });
        } catch (error) {
            setAuthData({
                isAuthenticated: false,
                user: null,
            });
        }
    };

    const loadAuthToken = async () => {
        try {
            const response = await fetchUserToken();
            console.log(response)
        } catch (error) {
            setAuthData({
                isAuthenticated: false,
                user: null,
            });
        }
    };

    useEffect(() => {

        if (false){
            loadUser();
        }else {
            loadAuthToken()
        }



        console.log(1);
        
    }, []);

    return (
        <AuthContext.Provider value={{ authData, setAuthData, refreshUser: loadUser }}>{children}</AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
