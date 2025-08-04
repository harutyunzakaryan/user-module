import React from 'react';
import { useTranslation } from 'react-i18next';
import { Grid, Row, Col, theme } from '@hkarapetyan/react-component';

import Footer from './Footer';
import Header from './Header';
import Sidebar from './Sidebar';
import { useThemeMode } from '../../context/ThemeContext';
import { useLayout } from '../../context/LayoutContext';
import Container from '../Container';

import styles from './Layout.module.css';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { useBreakpoint } = Grid;
    const screens = useBreakpoint();
    const { i18n } = useTranslation();
    const { token } = theme.useToken();
    const { isDark } = useThemeMode();
    const { showSidebar } = useLayout();
    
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
                    <Row gutter={24}>
                        {screens.lg && showSidebar && (
                            <Col span={5} style={{ background: token.colorBgBase }}>
                                <Sidebar language={i18n.language} />
                            </Col>
                        )}
                        <Col span={screens.lg && showSidebar ? 19 : 24}>
                            <section className={`${styles.topMargin} ${styles.contentArea}`}>
                                {children}
                            </section>
                        </Col>
                    </Row>
                </Container>
            </main>
            <div style={{ borderTop: `1px solid ${token.colorBorderSecondary}`, marginTop: 80 }}></div>
            <Container>
                <Footer language={i18n.language} />
            </Container>
        </div>
    );
};

export default Layout;
