import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

type ThemeMode = 'light' | 'dark';

const LOCAL_STORAGE_KEY = 'theme-mode';
const COOKIE_KEY = 'user-cookie';

const ThemeContext = createContext<{
    algorithm: ThemeMode;
    setAlgorithm: (mode: ThemeMode) => void;
    isDark: () => boolean;
}>({
    algorithm: 'light',
    setAlgorithm: () => {},
    isDark: () => false,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cookies, setCookie, removeCookie] = useCookies(['user-cookie']);
    const [algorithm, setAlgorithmState] = useState<ThemeMode>(() => {
        return cookies[COOKIE_KEY] === 1 ? 'dark' : 'light';
    });

    useEffect(() => {
        const date = new Date();
        date.setFullYear(date.getFullYear() + 3);
        algorithm === 'dark' ? setCookie(COOKIE_KEY, 1, {
            path: '/',
            expires: date
          }) : removeCookie(COOKIE_KEY, {path: '/'});
        localStorage.setItem(LOCAL_STORAGE_KEY, algorithm);
    }, [algorithm]);

    const setAlgorithm = (mode: ThemeMode) => {
        setAlgorithmState(mode);
    };

    return (
        <ThemeContext.Provider
            value={{
                algorithm,
                setAlgorithm,
                isDark: () => algorithm === 'dark',
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useThemeMode = () => useContext(ThemeContext);