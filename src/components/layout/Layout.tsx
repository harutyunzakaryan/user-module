import React, {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from '../../context/ThemeContext';
import {
    Grid,
    Row,
    Col,
    ConfigProvider,
    theme as antdTheme
} from 'antd';


import styles from './Layout.module.css';
import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";


const Layout: React.FC<{ children: React.ReactNode }> = ({children}) => {

    const {useBreakpoint} = Grid;
    const screens = useBreakpoint();
    const {isDarkMode} = useTheme();
    const {i18n} = useTranslation();

    useEffect(() => {
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);


    return (
        <ConfigProvider
            theme={{
                algorithm: isDarkMode ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
            }}
        >
            <div className={`${styles.layoutWrapper} ${isDarkMode ? styles.darkMode : ''}`}>
                <Header/>
                <main className={styles.customContainer}>
                    <Row gutter={24}>
                        {screens.lg && (
                            <Col span={5}>
                                <Sidebar isDarkMode={isDarkMode} theme={'light'} language={i18n.language}/>
                            </Col>
                        )}
                        <Col span={screens.lg ? 19 : 24}>
                            <section className={`${styles.topMargin} ${styles.contentArea}`}>
                                {children}
                            </section>
                        </Col>
                    </Row>
                </main>
                <Footer language={i18n.language}/>
            </div>
        </ConfigProvider>
    );
};

export default Layout;
