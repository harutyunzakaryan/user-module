import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    Grid,
    Button,
    Drawer,
    Menu,
    Typography,
    Container,
    Space,
} from '@hkarapetyan/react-component';
import { MenuOutlined, DownOutlined, UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useThemeMode } from '../../context/ThemeContext';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import { useThemeToken } from '../../hooks/useThemeToken';
import { Images } from '../../assets/images';
import { useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { loadUser } from '../../store/slices/authSlice';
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
    const user = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [leftDrawerVisible, setLeftDrawerVisible] = useState(false);
    const [openKeys, setOpenKeys] = useState<string[]>([]);
    const [mobileOpenSubmenu, setMobileOpenSubmenu] = useState<string | null>(null);
    const { isDark, setAlgorithm } = useThemeMode();
    const { getExternalUrl, getInternalUrl } = useLocalizedUrl();
    const { t, i18n } = useTranslation();
    const token = useThemeToken();
    const [avatarUrl, setAvatarUrl] = useState<any>('');
    const [preHeader, setPreHeader] = useState<any>(true);
    const location = useLocation();

    const SCROLL_THRESHOLD = 50;
    const lastScrollY = useRef(window.scrollY);
    const lastDirection = useRef<'up' | 'down' | null>(null);

    const isActiveRoute = (route: string) => {
        return location.pathname.includes(route);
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

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const diff = currentScrollY - lastScrollY.current;

            if (Math.abs(diff) < SCROLL_THRESHOLD) {
                return;
            }

            if (diff < 0 && lastDirection.current !== 'up') {
                setPreHeader(true);
                lastDirection.current = 'up';
            } else if (diff > 0 && lastDirection.current !== 'down') {
                setPreHeader(false);
                lastDirection.current = 'down';
            }

            lastScrollY.current = currentScrollY;
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const profileImage = user?.profile_image;
        if (profileImage) {
            const fullUrl = profileImage.startsWith('http')
                ? profileImage
                : getImagePathFromString(profileImage);
            setAvatarUrl(fullUrl);
        }
    }, [user]);

    useEffect(() => {
        const pathname = location.pathname;
        if (
            pathname.includes('job-invitations') ||
            pathname.includes('matching-jobs') ||
            pathname.includes('saved-jobs') ||
            pathname.includes('liked-jobs')
        ) {
            setMobileOpenSubmenu('jobs');
        } else if (
            pathname.includes('matching-trainings') ||
            pathname.includes('liked-trainings')
        ) {
            setMobileOpenSubmenu('trainings');
        } else {
            setMobileOpenSubmenu(null);
        }
    }, [location.pathname]);

    const mobileMenuLinks = (
        <Menu mode="vertical">
            <Menu.Item key="1">
                <a href={getExternalUrl('jobs')}>
                    <Text strong className="fs-18 fw-600">
                        {t('jobs')}
                    </Text>
                </a>
            </Menu.Item>
            <Menu.Item key="2">
                <a href={getExternalUrl('trainings')}>
                    <Text strong className="fs-18 fw-600">
                        {t('trainings')}
                    </Text>
                </a>
            </Menu.Item>
            <Menu.Item key="3">
                <a href={getExternalUrl('staffmedia')} target="_blank">
                    <Text strong className="fs-18 fw-600">
                        {t('StaffMedia')}
                    </Text>
                </a>
            </Menu.Item>
            <Menu.Item key="4">
                <a href={'https://careerfactory.am/'} target="_blank">
                    <Text strong className="fs-18 fw-600">
                        {t('Career Factory')}
                    </Text>
                </a>
            </Menu.Item>

            <div key="lang-row">
                <div
                    className="gap-8 d-flex "
                    style={{ alignItems: 'center', padding: '16px 24px' }}
                >
                    <span
                        className="fs-16"
                        onClick={() => handleLanguageChange('en')}
                        style={{ cursor: 'pointer' }}
                    >
                        ENG
                    </span>
                    <span
                        className="fs-16"
                        onClick={() => handleLanguageChange('ru')}
                        style={{ cursor: 'pointer' }}
                    >
                        РУС
                    </span>
                    <span
                        className="fs-16"
                        onClick={() => handleLanguageChange('am')}
                        style={{ cursor: 'pointer' }}
                    >
                        ՀԱՅ
                    </span>
                    <div className={styles.darkSwitcher}>
                        <img
                            onClick={() => setAlgorithm(isDark() ? 'light' : 'dark')}
                            src={isDark() ? Images.sunIcon : Images.moonIcon}
                            alt={isDark() ? 'Sun' : 'Moon'}
                            width={20}
                            height={20}
                        />
                    </div>
                </div>
            </div>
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
            <Menu.Item
                key="cv"
                icon={<img src={isDark() ? Images.myCvDark : Images.myCv} alt="CV" />}
                className={`${styles.mobileMenuItem} ${isActiveRoute('my-cv') ? styles.active : ''}`}
            >
                <Link to={getInternalUrl('my-cv')}>
                    {' '}
                    <Text strong className="fs-18">
                        {t('myCv')}
                    </Text>
                </Link>
            </Menu.Item>
            <Menu.Item
                key="history"
                icon={<img src={isDark() ? Images.historyDark : Images.history} alt="history" />}
                className={`${styles.mobileMenuItem} ${isActiveRoute('history') ? styles.active : ''}`}
            >
                <Link to={getInternalUrl('history')}>
                    {' '}
                    <Text strong className="fs-18">
                        {t('applicationHistory')}
                    </Text>
                </Link>
            </Menu.Item>
            <Menu.Item
                key="letters"
                icon={<img src={isDark() ? Images.lettersDark : Images.letters} alt="letters" />}
                className={`${styles.mobileMenuItem} ${isActiveRoute('letters') ? styles.active : ''}`}
            >
                <Link to={getInternalUrl('letters')}>
                    {' '}
                    <Text strong className="fs-18">
                        {t('myCoverLetters')}
                    </Text>
                </Link>
            </Menu.Item>
            <Menu.Item
                key="jobs"
                className={`${styles.mobileMenuItem} ${isActiveRoute('job-invitations') || isActiveRoute('matching-jobs') || isActiveRoute('saved-jobs') || isActiveRoute('liked-jobs') ? styles.active : ''}`}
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
                    <div className="d-flex">
                        <img
                            className={styles.linkImage}
                            src={isDark() ? Images.myJobsDark : Images.myJobs}
                            alt="myJobs"
                        />
                        <span className={styles.toggleTitle}>{t('myJobs')}</span>
                    </div>
                    <img
                        src={Images.arrow}
                        alt="Arrow"
                        className={mobileOpenSubmenu === 'jobs' ? styles.arrowRotated : ''}
                    />
                </div>
            </Menu.Item>
            {mobileOpenSubmenu === 'jobs' && (
                <div className={styles.childMenu}>
                    <Menu.Item
                        key="job_invitations"
                        className={`${styles.mobileMenuItem} ${isActiveRoute('job-invitations') ? styles.active : ''}`}
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('job-invitations')}>
                            {' '}
                            <Text strong className="fs-16 ml-6">
                                {t('jobInvitations')}
                            </Text>
                        </Link>
                    </Menu.Item>
                    <Menu.Item
                        key="matching_jobs"
                        className={`${styles.mobileMenuItem} ${isActiveRoute('matching-jobs') ? styles.active : ''}`}
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('matching-jobs')}>
                            {' '}
                            <Text strong className="fs-16 ml-6">
                                {t('matchingJobs')}
                            </Text>
                        </Link>
                    </Menu.Item>
                    <Menu.Item
                        key="saved_jobs"
                        className={`${styles.mobileMenuItem} ${isActiveRoute('saved-jobs') ? styles.active : ''}`}
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('saved-jobs')}>
                            {' '}
                            <Text strong className="fs-16 ml-6">
                                {t('savedJobs')}
                            </Text>
                        </Link>
                    </Menu.Item>
                    <Menu.Item
                        key="liked_jobs"
                        className={`${styles.mobileMenuItem} ${isActiveRoute('liked-jobs') ? styles.active : ''}`}
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('liked-jobs')}>
                            {' '}
                            <Text strong className="fs-16 ml-6">
                                {t('likedJobs')}
                            </Text>
                        </Link>
                    </Menu.Item>
                </div>
            )}
            <Menu.Item
                key="trainings"
                className={`${styles.mobileMenuItem} ${isActiveRoute('matching-trainings') || isActiveRoute('liked-trainings') ? styles.active : ''}`}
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
                    <div className="d-flex">
                        <img
                            className={styles.linkImage}
                            src={isDark() ? Images.myTrainingsDark : Images.myTrainings}
                            alt="myTrainings"
                        />
                        <span className={styles.toggleTitle}>{t('myTrainings')}</span>
                    </div>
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
                        className={`${styles.mobileMenuItem} ${isActiveRoute('matching-trainings') ? styles.active : ''}`}
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('matching-trainings')}>
                            {' '}
                            <Text strong className="fs-16 ml-6">
                                {t('matchingTrainings')}
                            </Text>
                        </Link>
                    </Menu.Item>
                    <Menu.Item
                        key="liked_trainings"
                        className={`${styles.mobileMenuItem} ${isActiveRoute('liked-trainings') ? styles.active : ''}`}
                        onClick={(e) => e.domEvent.stopPropagation()}
                    >
                        <Link to={getInternalUrl('liked-trainings')}>
                            {' '}
                            <Text strong className="fs-16 ml-6">
                                {t('likedTrainings')}
                            </Text>
                        </Link>
                    </Menu.Item>
                </div>
            )}
            <Menu.Item
                key="subscriptions"
                icon={<img src={isDark() ? Images.heartDark : Images.heart} alt="heart" />}
                className={`${styles.mobileMenuItem} ${isActiveRoute('subscriptions') ? styles.active : ''}`}
            >
                <Link to={getInternalUrl('subscriptions')}>
                    {' '}
                    <Text strong className="fs-18">
                        {t('subscriptions')}
                    </Text>
                </Link>
            </Menu.Item>
            <Menu.Item
                key="notifications"
                icon={
                    <img
                        src={isDark() ? Images.notificationDark : Images.notification}
                        alt="notification"
                    />
                }
                className={`${styles.mobileMenuItem} ${isActiveRoute('notifications') ? styles.active : ''}`}
            >
                <Link to={getInternalUrl('notifications')}>
                    {' '}
                    <Text strong className="fs-18">
                        {t('notifications')}
                    </Text>
                </Link>
            </Menu.Item>
            <Menu.Item
                key="settings"
                icon={
                    <img
                        src={isDark() ? Images.profileSettingsDark : Images.profileSettings}
                        alt="profileSettings"
                    />
                }
                className={`${styles.mobileMenuItem} ${isActiveRoute('settings') ? styles.active : ''}`}
            >
                <Link to={getInternalUrl('settings')}>
                    {' '}
                    <Text strong className="fs-18">
                        {t('profileSettings')}
                    </Text>
                </Link>
            </Menu.Item>
            <Menu.Item
                icon={
                    <img src={isDark() ? Images.logoutDark : Images.logout} alt="profileSettings" />
                }
                key="logout"
                className={styles.mobileMenuItem}
            >
                <a href={getExternalUrl('users/registration/logout')}>
                    <Text strong className="cursor-pointer fs-18">
                        {t('logout')}
                    </Text>
                </a>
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
            icon: <UserOutlined />,
        },
        {
            key: 'logout',
            label: 'Logout',
            icon: <LogoutOutlined />,
        },
    ];

    const handleUpdateUser = () => {
        dispatch(loadUser());
    };

    return (
        <div className={styles.headerWrapper}>
            {screens.lg && preHeader && (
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
                                <Link
                                    to="https://staff.am/staffmedia/"
                                    target="_blank"
                                    className={`${isDark() ? styles.darkPreHeader : styles.headerLink} ${isDark() ? 'darkPreHeader' : ''} fs-16 text-none`}
                                >
                                    <Text
                                        className={`${isDark() ? styles.darkPreHeader : styles.headerLink}`}
                                    >
                                        staffmedia.am
                                    </Text>
                                </Link>
                                <Link
                                    to="https://careerfactory.am/"
                                    target="_blank"
                                    className={`${isDark() ? styles.darkPreHeader : styles.headerLink} ${isDark() ? 'darkPreHeader' : ''}  fs-16 text-none`}
                                >
                                    <Text
                                        className={`${isDark() ? styles.darkPreHeader : styles.headerLink}`}
                                    >
                                        Career Factory
                                    </Text>
                                </Link>
                                <Link
                                    to="https://company.staff.am/compass-by-staff-am"
                                    target="_blank"
                                    className={`${isDark() ? styles.darkPreHeader : styles.headerLink}  fs-16 text-none`}
                                >
                                    <Text
                                        className={`${isDark() ? styles.darkPreHeader : styles.headerLink}`}
                                    >
                                        Compass by staff.am
                                    </Text>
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
                                    <Text
                                        className={`${isDark() ? styles.darkPreHeader : styles.headerLink}`}
                                    >
                                        ENG
                                    </Text>
                                </span>

                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleLanguageChange('ru')}
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, () => handleLanguageChange('ru'))
                                    }
                                >
                                    <Text
                                        className={`${isDark() ? styles.darkPreHeader : styles.headerLink}`}
                                    >
                                        РУС
                                    </Text>
                                </span>

                                <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => handleLanguageChange('am')}
                                    onKeyDown={(e) =>
                                        handleKeyDown(e, () => handleLanguageChange('am'))
                                    }
                                >
                                    <Text
                                        className={`${isDark() ? styles.darkPreHeader : styles.headerLink}`}
                                    >
                                        ՀԱՅ
                                    </Text>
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
                            <a href={getExternalUrl('')}>
                                <img
                                    src={isDark() ? Images.logoDark : Images.logo}
                                    alt="Logo"
                                    className={styles.logo}
                                />
                            </a>
                            <Menu
                                mode="horizontal"
                                className={`${styles.horizontalMenu}`}
                                selectable={false}
                                openKeys={openKeys}
                                onOpenChange={setOpenKeys}
                            >
                                <div key="jobs" className={styles.menuItem}>
                                    <a href={getExternalUrl('jobs')}>
                                        <Text className="fs-16 headerHover">{t('jobs')}</Text>
                                    </a>
                                </div>
                                <div key="trainings" className={styles.menuItem}>
                                    <a href={getExternalUrl('trainings')}>
                                        <Text className="fs-16 headerHover">{t('trainings')}</Text>
                                    </a>
                                </div>
                                <div key="companies" className={styles.menuItem}>
                                    <a href={getExternalUrl('companies')}>
                                        <Text className="fs-16 headerHover">{t('companies')}</Text>
                                    </a>
                                </div>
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
                                                {user?.first_name || 'Guest'}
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
                                        <Link to={getInternalUrl('my-cv')}>
                                            <Text>{t('profile')}</Text>
                                        </Link>
                                    </Menu.Item>
                                    <Menu.Item key="logout">
                                        <a href={getExternalUrl('users/registration/logout')}>
                                            <Text>{t('logout')}</Text>
                                        </a>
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
                            <a href={getExternalUrl('')}>
                                <img
                                    src={isDark() ? Images.logoDark : Images.logo}
                                    alt="Logo"
                                    className={styles.logo}
                                />
                            </a>
                            <Button
                                type="text"
                                icon={<MenuOutlined className="fs-24" />}
                                onClick={() => setDrawerVisible(true)}
                            />
                            <Drawer
                                style={{ background: token.colorBgBase }}
                                title={<Text className="fs-18">{t('menu')}</Text>}
                                placement="right"
                                onClose={() => setDrawerVisible(false)}
                                open={drawerVisible}
                            >
                                <div>{mobileMenuLinks}</div>
                            </Drawer>
                            <Drawer
                                style={{ background: token.colorBgBase }}
                                title={<Text className="fs-18">{t('profile')}</Text>}
                                placement="left"
                                onClose={() => setLeftDrawerVisible(false)}
                                open={leftDrawerVisible}
                            >
                                <div className={` ${isDark() ? styles.darkMenu : ''}`}>
                                    {mobileLeftMenuLinks}
                                </div>
                            </Drawer>
                        </>
                    )}
                </Container>
            </header>
        </div>
    );
};

export default Header;
