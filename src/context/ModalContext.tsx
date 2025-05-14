import React, { createContext, useContext, useState } from 'react';

export const ModalContext = createContext<any>(null);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
    const [modal, setModal] = useState<null | React.ReactNode>(null);

    const showModal = (component: React.ReactNode) => setModal(component);
    const hideModal = () => setModal(null);

    return (
        <ModalContext.Provider value={{ showModal, hideModal }}>
            {children}
            {modal}
        </ModalContext.Provider>
    );
};

export const useModal = () => useContext(ModalContext);
