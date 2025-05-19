import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeMode = 'light' | 'dark';

const LOCAL_STORAGE_KEY = 'theme-mode';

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
    const [algorithm, setAlgorithmState] = useState<ThemeMode>(() => {
        const storedMode = localStorage.getItem(LOCAL_STORAGE_KEY);
        return (storedMode === 'dark' || storedMode === 'light') ? storedMode : 'light';
    });

    useEffect(() => {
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
