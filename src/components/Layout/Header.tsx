import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Grid, Button, Drawer, Menu, Typography, Container, Space } from '@hkarapetyan/react-component';
import { MenuOutlined, DownOutlined, UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { AuthContext } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { useThemeMode } from '../../context/ThemeContext';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import { useThemeToken } from '../../hooks/useThemeToken';
import { Images } from '../../assets/images';
import { useClientApi } from '../../api/clientApi';
import { MenuClickEventHandler } from 'rc-menu/lib/interface';

import styles from './Layout.module.css';
import { getImagePathFromString } from '../../utils/helper';

const { Text } = Typography;

interface MenuItem {
    key: string;
    label: string;
    icon?: React.ReactNode;
}

interface MenuClickEvent {
    key: string;
    keyPath: string[];
    item: React.ReactInstance;
    domEvent: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>;
}

const Header: React.FC = () => {
    const { useBreakpoint } = Grid;
    const screens = useBreakpoint();
    const authContext = useContext(AuthContext);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [leftDrawerVisible, setLeftDrawerVisible] = useState(false);
    const [openKeys, setOpenKeys] = useState<string[]>([]);
    const [mobileOpenSubmenu, setMobileOpenSubmenu] = useState<string | null>(null);
    const { isDark, setAlgorithm } = useThemeMode();
    const navigate = useNavigate();
    const { getExternalUrl, getInternalUrl } = useLocalizedUrl();
    const { t, i18n } = useTranslation();
    const token = useThemeToken();
    const [avatarUrl, setAvatarUrl] = useState<any>('');
    const { logOut } = useClientApi();

    const handleLogout = async () => {
        try {
            await logOut();
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang);
    
        const pathParts = window.location.pathname.split('/');
        if (['en', 'ru', 'am'].includes(pathParts[1])) {
            pathParts[1] = lang;
        } else {
            pathParts.splice(1, 0, lang);
        }
        const newPath = pathParts.join('/') + window.location.search + window.location.hash;
        window.location.replace(newPath);
    };

    const handleMenuClick = (event: MenuClickEvent) => {
        if (event.key === 'logout') {
            handleLogout();
        } else if (event.key === 'profile') {
            navigate('/profile');
        }
    };

    useEffect(() => {
        const profileImage = authContext?.authData?.user?.profile_image;
        if (profileImage) {
            const fullUrl = profileImage.startsWith('http')
                ? profileImage
                : getImagePathFromString(profileImage);
            setAvatarUrl(fullUrl);
        }
    }, [authContext]);

    const mobileMenuLinks = (
        <Menu mode="vertical">
            <Menu.Item key="1">
                <a href={getExternalUrl('jobs')} className="fs-16">
                    <Text>{t('jobs')}</Text>
                </a>
            </Menu.Item>
            <Menu.Item key="2">
                <a href={getExternalUrl('trainings')} className="fs-16">
                    <Text>{t('trainings')}</Text>
                </a>
            </Menu.Item>
            <Menu.Item key="3">
                <a href={getExternalUrl('staffmedia')} className="fs-16">
                    <Text>{t('StaffMedia')}</Text>
                </a>
            </Menu.Item>
            <Menu.Item key="3">
                <a href={'https://careerfactory.am/'} className="fs-16">
                    <Text>{t('Career Factory')}</Text>
                </a>
            </Menu.Item>
        </Menu>
    );

    const mobileLeftMenuLinks = (
        <Menu
            mode="vertical"
            onClick={(info) => {
                if (info.key !== 'jobs' && info.key !== 'trainings') {
                    setLeftDrawerVisible(false);
                }
            }}
        >
            <Menu.Item key="cv">
                <Link to={getInternalUrl('my-cv')}>{t('myCv')}</Link>
            </Menu.Item>
            <Menu.Item key="history">
                <Link to={getInternalUrl('history')}>{t('applicationHistory')}</Link>
            </Menu.Item>
            <Menu.Item key="letters">
                <Link to={getInternalUrl('letters')}>{t('myCoverLetters')}</Link>
            </Menu.Item>
            <Menu.Item
                key="jobs"
                onClick={(e) => {
                    e.domEvent.stopPropagation();
                    setMobileOpenSubmenu((prev) => (prev === 'jobs' ? null : 'jobs'));
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    {t('myJobs')}
                    <img
                        src={Images.arrow}
                        alt="Arrow"
                        className={mobileOpenSubmenu === 'jobs' ? styles.arrowRotated : ''}
                    />
                </div>
            </Menu.Item>
            {mobileOpenSubmenu === 'jobs' && (
                <div className={styles.childMenu}>
                    <Menu.Item key="job_invitations" onClick={(e) => e.domEvent.stopPropagation()}>
                        <Link to={getInternalUrl('job-invitations')}>{t('jobInvitations')}</Link>
                    </Menu.Item>
                    <Menu.Item key="matching_jobs" onClick={(e) => e.domEvent.stopPropagation()}>
                        <Link to={getInternalUrl('matching-jobs')}>{t('matchingJobs')}</Link>
                    </Menu.Item>
                    <Menu.Item key="saved_jobs" onClick={(e) => e.domEvent.stopPropagation()}>
                        <Link to={getInternalUrl('saved-jobs')}>{t('savedJobs')}</Link>
                    </Menu.Item>
                    <Menu.Item key="liked_jobs" onClick={(e) => e.domEvent.stopPropagation()}>
                        <Link to={getInternalUrl('liked-jobs')}>{t('likedJobs')}</Link>
                    </Menu.Item>
                </div>
            )}
            <Menu.Item
                key="trainings"
                onClick={(e) => {
                    e.domEvent.stopPropagation();
                    setMobileOpenSubmenu((prev) => (prev === 'trainings' ? null : 'trainings'));
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    {t('myTrainings')}
                    <img
                        src={Images.arrow}
                        alt="Arrow"
                        className={mobileOpenSubmenu === 'trainings' ? styles.arrowRotated : ''}
                    />
                </div>
            </Menu.Item>
            {mobileOpenSubmenu === 'trainings' && (
                <div className={styles.childMenu}>
                    <Menu.Item
                        key="matching_trainings"
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('matching-trainings')}>
                            {t('matchingTrainings')}
                        </Link>
                    </Menu.Item>
                    <Menu.Item key="liked_trainings" onClick={(e) => e.domEvent.stopPropagation()}>
                        <Link to={getInternalUrl('liked-trainings')}>{t('likedTrainings')}</Link>
                    </Menu.Item>
                </div>
            )}
            <Menu.Item key="subscriptions">
                <Link to={getInternalUrl('subscriptions')}>{t('subscriptions')}</Link>
            </Menu.Item>
            <Menu.Item key="notifications">
                <Link to={getInternalUrl('notifications')}>{t('notifications')}</Link>
            </Menu.Item>
            <Menu.Item key="settings">
                <Link to={getInternalUrl('settings')}>{t('profileSettings')}</Link>
            </Menu.Item>
            <Menu.Item key="logout">
                <Text onClick={handleLogout} className="cursor-pointer">{t('logout')}</Text>
            </Menu.Item>
        </Menu>
    );

    const handleKeyDown = (event, action) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            action();
        }
    };

    const menuItems: MenuItem[] = [
        {
            key: 'profile',
            label: 'Profile',
            icon: <UserOutlined />
        },
        {
            key: 'logout',
            label: 'Logout',
            icon: <LogoutOutlined />
        }
    ];

    return (
        <>
            {screens.lg && (
                <div
                    className={styles.preHeaderWrapper}
                    style={{
                        backgroundColor: isDark() ? token.colorBgElevated : '',
                        color: token.colorText,
                    }}
                >
                    <Container>
                        <div className={styles.preHeader}>
                            <nav className={styles.navItem}>
                                <Link to="https://staff.am/staffmedia/" className="fs-16 text-none">
                                    <Text>staffmedia.am</Text>
                                </Link>
                                <Link to="https://careerfactory.am/" className="fs-16 text-none">
                                    <Text>Career Factory</Text>
                                </Link>
                                <Link
                                    to="https://staff.am/staffmedia/compass-by-staff-am/"
                                    className="fs-16 text-none"
                                >
                                    <Text>Compass by staff.am</Text>
                                </Link>
                            </nav>
                            <div className={styles.lang}>
                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleLanguageChange('en')}
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, () => handleLanguageChange('en'))
                                    }
                                >
                                    <Text>ENG</Text>
                                </span>

                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleLanguageChange('ru')}
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, () => handleLanguageChange('ru'))
                                    }
                                >
                                    <Text>РУС</Text>
                                </span>

                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleLanguageChange('am')}
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, () => handleLanguageChange('am'))
                                    }
                                >
                                    <Text>ՀԱՅ</Text>
                                </span>

                                <span
                                    role="button"
                                    tabIndex={0}
                                    className="ml-8"
                                    onClick={() => setAlgorithm(isDark() ? 'light' : 'dark')}
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, () =>
                                            setAlgorithm(isDark() ? 'light' : 'dark'),
                                        )
                                    }
                                >
                                    <img
                                        src={isDark() ? Images.sunIcon : Images.moonIcon}
                                        alt={isDark() ? 'Sun' : 'Moon'}
                                        width={20}
                                        height={20}
                                    />
                                </span>
                            </div>
                        </div>
                    </Container>
                </div>
            )}

            <header
                className={`${styles.header} py-20`}
                style={{
                    backgroundColor: token.colorBgBase,
                    color: token.colorText,
                    borderColor: isDark() ? token.colorBorder : token.controlItemBgHover,
                }}
            >
                <Container className={`${styles.headerMobile} d-flex`}>
                    {screens.lg ? (
                        <>
                            <img
                                src={isDark() ? Images.logoDark : Images.logo}
                                alt="Logo"
                                className={styles.logo}
                            />

                            <Menu
                                mode="horizontal"
                                className={`${styles.horizontalMenu}`}
                                selectable={false}
                                openKeys={openKeys}
                                onOpenChange={setOpenKeys}
                            >
                                <Menu.Item key="jobs" className={styles.menuItem}>
                                    <a href={getExternalUrl('jobs')}>
                                        <Text className="fs-16">{t('jobs')}</Text>
                                    </a>
                                </Menu.Item>
                                <Menu.Item key="trainings" className={styles.menuItem}>
                                    <a href={getExternalUrl('trainings')}>
                                        <Text className="fs-16">{t('trainings')}</Text>
                                    </a>
                                </Menu.Item>
                                <Menu.Item key="companies" className={styles.menuItem}>
                                    <a href={getExternalUrl('companies')}>
                                        <Text className="fs-16">{t('companies')}</Text>
                                    </a>
                                </Menu.Item>
                                <Menu.SubMenu
                                    key="user"
                                    className={`fs-16 ${styles.noHoverBorder}`}
                                    title={
                                        <div className={`${styles.profile} gap-8`}>
                                            <img
                                                src={
                                                    avatarUrl
                                                        ? avatarUrl
                                                        : isDark()
                                                          ? Images.headerUserDark
                                                          : Images.headerUser
                                                }
                                                alt="User"
                                                className={styles.avatar}
                                            />
                                            <Text className="fs-16">
                                                {t('hello')}{' '}
                                                {authContext?.authData.user?.first_name || 'Guest'}
                                            </Text>
                                            <DownOutlined
                                                className={
                                                    openKeys.includes('user')
                                                        ? styles.arrowRotated
                                                        : ''
                                                }
                                                style={{ color: token.colorText }}
                                            />
                                        </div>
                                    }
                                >
                                    <Menu.Item key="profile">
                                        <Link to={getInternalUrl('settings')}>
                                            <Text>{t('profile')}</Text>
                                        </Link>
                                    </Menu.Item>
                                    <Menu.Item key="logout">
                                        <Text onClick={handleLogout}>{t('logout')}</Text>
                                    </Menu.Item>
                                </Menu.SubMenu>
                            </Menu>
                        </>
                    ) : (
                        <>
                            <Button
                                type="text"
                                icon={<UserOutlined className="fs-24" />}
                                onClick={() => setLeftDrawerVisible(true)}
                            />
                            <img
                                src={isDark() ? Images.logoDark : Images.logo}
                                alt="Logo"
                                className={styles.logo}
                            />
                            <Button
                                type="text"
                                icon={<MenuOutlined className="fs-24" />}
                                onClick={() => setDrawerVisible(true)}
                            />
                            <Drawer
                                title={<Text>{t('menu')}</Text>}
                                placement="right"
                                onClose={() => setDrawerVisible(false)}
                                open={drawerVisible}
                            >
                                <div>{mobileMenuLinks}</div>
                            </Drawer>
                            <Drawer
                                title={<Text>{t('profile')}</Text>}
                                placement="left"
                                onClose={() => setLeftDrawerVisible(false)}
                                open={leftDrawerVisible}
                            >
                                <div>{mobileLeftMenuLinks}</div>
                            </Drawer>
                        </>
                    )}
                </Container>
            </header>
        </>
    );
};

export default Header;
