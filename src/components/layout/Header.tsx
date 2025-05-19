import React, {useContext, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Grid, Button, Drawer, Menu, Typography} from '@hkarapetyan/react-component';
import {MenuOutlined, DownOutlined, UserOutlined} from '@ant-design/icons';
import {AuthContext} from '../../context/AuthContext';
import {useTranslation} from 'react-i18next';
import {useThemeMode} from '../../context/ThemeContext';
import {useLocalizedUrl} from '../../hooks/useLocalizedUrl';
import {useThemeToken} from "../../hooks/useThemeToken";
import {Images} from '../../assets/images';
import Container from "../Container";
import styles from './Layout.module.css';


const Header: React.FC = () => {
    const {useBreakpoint} = Grid;
    const screens = useBreakpoint();
    const authContext = useContext(AuthContext);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [leftDrawerVisible, setLeftDrawerVisible] = useState(false);
    const [openKeys, setOpenKeys] = useState<string[]>([]);
    const {isDark, setAlgorithm} = useThemeMode();
    const navigate = useNavigate();
    const {getExternalUrl, getInternalUrl} = useLocalizedUrl();
    const {t, i18n} = useTranslation();
    const {Text} = Typography;
    const token = useThemeToken();

    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang);
        navigate(`/${lang}/user`);
    };

    const handleSubMenuToggle = (key: string) => {
        setOpenKeys(prev =>
            prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
        );
    };

    const mobileMenuLinks = (
        <Menu mode="vertical">
            <Menu.Item key="1">
                <a href={getExternalUrl('jobs')} className="fz-16">
                    <Text>{t('jobs')}</Text>
                </a>
            </Menu.Item>
            <Menu.Item key="2">
                <a href={getExternalUrl('trainings')} className="fz-16">
                    <Text>{t('trainings')}</Text>
                </a>
            </Menu.Item>
            <Menu.Item key="3">
                <a href={getExternalUrl('companies')} className="fz-16">
                    <Text>{t('companies')}</Text>
                </a>
            </Menu.Item>
            <Menu.Item key="4">
                <Link to={getInternalUrl(`settings`)}>
                    <Text>{t('profile')}</Text>
                </Link>
            </Menu.Item>
            <Menu.Item key="5">
                <Text>{t('logout')}</Text>
            </Menu.Item>
        </Menu>
    );

    return (
        <>
            {screens.lg && (
                <div className={styles.preHeaderWrapper} style={{
                    backgroundColor: isDark() ? token.colorBgElevated : '',
                    color: token.colorText,
                }}>
                    <Container>
                    <div className={styles.preHeader}>
                        <nav className={styles.navItem}>
                            <Link to="https://staff.am/staffmedia/" className="fz-16 text-none">
                                <Text>staffmedia.am</Text>
                            </Link>
                            <Link to="https://careerfactory.am/" className="fz-16 text-none">
                                <Text>Career Factory</Text>
                            </Link>
                            <Link to="https://staff.am/staffmedia/compass-by-staff-am/" className="fz-16 text-none">
                                <Text>Compass by staff.am</Text>
                            </Link>
                        </nav>
                        <div className={styles.lang}>
                            <span onClick={() => handleLanguageChange('en')}><Text >ENG</Text></span>
                            <span onClick={() => handleLanguageChange('ru')}><Text >РУС</Text></span>
                            <span onClick={() => handleLanguageChange('am')}><Text >ՀԱՅ</Text></span>
                            <span className="ml-8" onClick={() => setAlgorithm(isDark() ? 'light' : 'dark')}>
                                <img
                                    src={isDark() ? Images.moonIcon : Images.sunIcon}
                                    alt={isDark() ? 'Moon' : 'Sun'}
                                    width={20}
                                    height={20}
                                />
                            </span>
                        </div>
                    </div>
                    </Container>
                </div>
            )}

            <header className={`${styles.header} py-20`} style={{
                backgroundColor: token.colorBgBase,
                color: token.colorText,
                borderColor: token.colorBorder
            }}>
                <Container className="d-flex">
                <img src={isDark() ? Images.logoDark : Images.logo} alt="Logo" className={styles.logo}/>

                {screens.lg ? (
                    <Menu
                        mode="horizontal"
                        className={`${styles.horizontalMenu}`}
                        selectable={false}
                        openKeys={openKeys}
                        onOpenChange={setOpenKeys}
                    >
                        <Menu.Item key="jobs">
                            <a href={getExternalUrl('jobs')} className="fz-16">
                                <Text className="fs-16">{t('jobs')}</Text>
                            </a>
                        </Menu.Item>
                        <Menu.Item key="trainings">
                            <a href={getExternalUrl('trainings')} className="fz-16">
                                <Text className="fs-16">{t('trainings')}</Text>
                            </a>
                        </Menu.Item>
                        <Menu.Item key="companies">
                            <a href={getExternalUrl('companies')} className="fz-16">
                                <Text className="fs-16">{t('companies')}</Text>
                            </a>
                        </Menu.Item>
                        <Menu.SubMenu
                            key="user"
                            className={`fs-16 ${styles.noHoverBorder}`}
                            title={
                                <div className={`${styles.profile} gap-8`} onClick={() => handleSubMenuToggle('user')}>
                                    <img src={Images.headerUser} alt="User" className={styles.avatar}/>
                                    <Text>
                                        {t('hello')} {authContext?.authData.user?.name || 'Guest'}
                                    </Text>
                                    <DownOutlined
                                        className={openKeys.includes('user') ? styles.arrowRotated : ''}
                                        style={{color: token.colorText}}
                                    />
                                </div>
                            }
                        >
                            <Menu.Item key="profile">
                                <Link  to={getInternalUrl('settings')}>
                                    <Text>{t('profile')}</Text>
                                </Link>
                            </Menu.Item>
                            <Menu.Item key="logout">
                                <Text>{t('logout')}</Text>
                            </Menu.Item>
                        </Menu.SubMenu>
                    </Menu>
                ) : (
                    <>
                        <Button type="text" icon={<UserOutlined />} onClick={() => setLeftDrawerVisible(true)}/>
                        <Button type="text" icon={<MenuOutlined />} onClick={() => setDrawerVisible(true)}/>
                        <Drawer
                            title={<Text>{t('menu')}</Text>}
                            placement="right"
                            onClose={() => setDrawerVisible(false)}
                            open={drawerVisible}
                        >
                            <div style={{paddingTop: '1rem'}}>
                                {mobileMenuLinks}
                            </div>
                        </Drawer>
                        <Drawer
                            title={<Text>{t('profile')}</Text>}
                            placement="left"
                            onClose={() => setLeftDrawerVisible(false)}
                            open={leftDrawerVisible}
                        >
                            <Menu mode="vertical">
                                <Menu.Item key="1">
                                    <Link to={getInternalUrl('settings')}>
                                        <Text>{t('profile')}</Text>
                                    </Link>
                                </Menu.Item>
                                <Menu.Item key="2">
                                    <Text>{t('logout')}</Text>
                                </Menu.Item>
                            </Menu>
                        </Drawer>
                    </>
                )}
                </Container>
            </header>
        </>
    );
};

export default Header;
