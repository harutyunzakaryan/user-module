import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LayoutContextType {
    showSidebar: boolean;
    setShowSidebar: (show: boolean) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export const useLayout = () => {
    const context = useContext(LayoutContext);
    if (context === undefined) {
        throw new Error('useLayout must be used within a LayoutProvider');
    }
    return context;
};

interface LayoutProviderProps {
    children: ReactNode;
}

export const LayoutProvider: React.FC<LayoutProviderProps> = ({ children }) => {
    const [showSidebar, setShowSidebar] = useState(true);

    return (
        <LayoutContext.Provider value={{ showSidebar, setShowSidebar }}>
            {children}
        </LayoutContext.Provider>
    );
}; 