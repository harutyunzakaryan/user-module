import React, {useContext, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Grid, Button, Drawer, Dropdown, Menu} from 'antd';
import {MenuOutlined, DownOutlined} from '@ant-design/icons';
import {AuthContext} from '../../context/AuthContext';
import {useTheme} from '../../context/ThemeContext';
import {useTranslation} from 'react-i18next';

import {Images} from '../../assets/images';
import styles from './Layout.module.css';

const Header: React.FC = () => {
    const {useBreakpoint} = Grid;
    const screens = useBreakpoint();
    const authContext = useContext(AuthContext);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const {isDarkMode, toggleDarkMode} = useTheme();
    const navigate = useNavigate();
    const {t, i18n} = useTranslation();

    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang);
        navigate(`/${lang}/user`);
    };

    const userMenu = (
        <Menu>
            <Menu.Item key="1">
                <Link to={`/${i18n.language}/user/settings`}>{t('profile')}</Link>
            </Menu.Item>
            <Menu.Item key="2">{t('logout')}</Menu.Item>
        </Menu>
    );

    const mobileMenuLinks = (
        <Menu mode="vertical">
            <Menu.Item key="1">
                <a
                    href={`${import.meta.env.VITE_BASE_URL}/${i18n.language}/jobs`}
                    className={styles.link}
                >
                    {t('jobs')}
                </a>
            </Menu.Item>
            <Menu.Item key="2">
                <a
                    href={`${import.meta.env.VITE_BASE_URL}/${i18n.language}/trainings`}
                    className={styles.link}
                >
                    {t('trainings')}
                </a>
            </Menu.Item>
            <Menu.Item key="3">
                <a
                    href={`${import.meta.env.VITE_BASE_URL}/${i18n.language}/companies`}
                    className={styles.link}
                >
                    {t('companies')}
                </a>
            </Menu.Item>
            <Menu.Item key="4">
                <Link to={`/${i18n.language}/user/settings`}>{t('profile')}</Link>
            </Menu.Item>
            <Menu.Item key="5">{t('logout')}</Menu.Item>
        </Menu>
    );

    const menuLinks = (
        <>
            <a
                href={`${import.meta.env.VITE_BASE_URL}/${i18n.language}/jobs`}
                className={styles.link}
            >
                {t('jobs')}
            </a>

            <a
                href={`${import.meta.env.VITE_BASE_URL}/${i18n.language}/trainings`}
                className={styles.link}
            >
                {t('trainings')}
            </a>

            <a
                href={`${import.meta.env.VITE_BASE_URL}/${i18n.language}/companies`}
                className={styles.link}
            >
                {t('companies')}
            </a>

            <Dropdown
                overlay={userMenu}
                trigger={['click']}
                open={dropdownOpen}
                onOpenChange={setDropdownOpen}
            >
                <div className={styles.profile}
                     style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <img src={Images.headerUser} alt="User" className={styles.avatar}/>
                    <div style={{display: 'flex', alignItems: 'center'}}>
                        {t('hello')} {authContext?.authData.user?.name || 'Guest'}
                        <DownOutlined
                            className={dropdownOpen ? styles.arrowRotated : ''}
                            style={{marginLeft: 10, transition: 'transform 0.3s ease'}}
                        />
                    </div>
                </div>
            </Dropdown>
        </>
    );

    return (
        <>
            {screens.lg && (
                <div className={`${styles.customContainer} ${styles.preHeader}`}>
                    <nav className={styles.nav}>
                        <Link to="https://staff.am/staffmedia/" className={styles.link}>staffmedia.am</Link>
                        <Link to="https://careerfactory.am/" className={styles.link}>Career Factory</Link>
                        <Link to="https://staff.am/staffmedia/compass-by-staff-am/" className={styles.link}>Compass by
                            staff.am</Link>
                    </nav>
                    <div className={styles.lang}>
                        <span onClick={() => handleLanguageChange('en')}>ENG</span>
                        <span onClick={() => handleLanguageChange('ru')}>РУС</span>
                        <span onClick={() => handleLanguageChange('am')}>ՀԱՅ</span>
                        <span onClick={toggleDarkMode} style={{cursor: 'pointer', marginLeft: '1rem'}}>
                            <img
                                src={isDarkMode ? Images.moonIcon : Images.sunIcon}
                                alt={isDarkMode ? 'Moon' : 'Sun'}
                                width={20}
                                height={20}
                            />
                        </span>
                    </div>
                </div>
            )}

            <header className={`${styles.customContainer} ${styles.header}`}>
                <img src={Images.logo} alt="Logo" className={styles.logo}/>

                {screens.lg ? (
                    <nav className={styles.nav}>{menuLinks}</nav>
                ) : (
                    <>
                        <Button type="text" icon={<MenuOutlined/>} onClick={() => setDrawerVisible(true)}/>
                        <Drawer
                            title={t('menu')}
                            placement="right"
                            onClose={() => setDrawerVisible(false)}
                            open={drawerVisible}
                        >
                            <div style={{paddingTop: '1rem'}}>
                                {mobileMenuLinks}
                            </div>
                        </Drawer>
                    </>
                )}
            </header>
        </>
    );
};

export default Header;
