import React from 'react';
import { useTranslation } from 'react-i18next';
import { Grid, theme } from '@hkarapetyan/react-component';

import Footer from './Footer';
import Header from './Header';
import { useThemeMode } from '../../context/ThemeContext';
import Container from '../Container';

import styles from './Layout.module.css';

const NotFoundLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { i18n } = useTranslation();
    const { token } = theme.useToken();
    const { isDark } = useThemeMode();
    
    return (
        <div
            className={`${styles.layoutWrapper} ${isDark() ? 'dark' : 'light'}`}
            style={{
                backgroundColor: token.colorBgBase,
                color: token.colorText,
            }}
        >
            <Header />
            <main>
                <Container>
                    <section className={`${styles.topMargin} ${styles.contentArea}`}>
                        {children}
                    </section>
                </Container>
            </main>
            <div style={{ borderTop: `1px solid ${token.colorBorderSecondary}`, marginTop: 80 }}></div>
            <Container>
                <Footer language={i18n.language} />
            </Container>
        </div>
    );
};

export default NotFoundLayout; 