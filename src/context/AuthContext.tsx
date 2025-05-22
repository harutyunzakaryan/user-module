import React, { createContext, useState, useEffect, ReactNode } from 'react';
import {useClientApi} from "../api/clientApi";


interface User {
    id: string;
    name: string;
    email: string;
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

    const {getUser} = useClientApi();

    useEffect(() => {
        const loadUser = async () => {
            try {
                const user = await getUser();
                setAuthData({
                    isAuthenticated: true,
                    user: user,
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
        <AuthContext.Provider value={{ authData, setAuthData }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
