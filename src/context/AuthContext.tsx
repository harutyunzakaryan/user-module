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

    const { getUser } = useClientApi();

    useEffect(() => {
        const loadUser = async () => {
            try {
                const response = (await getUser()) as UserResponse;
                setAuthData({
                    isAuthenticated: true,
                    user: {
                        ...response.user,
                        personal_skills: response.personal_skills,
                        skills: response.skills,
                        languages: response.languages,
                    },
                });
            } catch (error) {
                setAuthData({
                    isAuthenticated: false,
                    user: null,
                });
            }
        };

        loadUser();
    }, []);

    return (
        <AuthContext.Provider value={{ authData, setAuthData }}>{children}</AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
