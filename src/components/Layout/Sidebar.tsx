import React, { useState, useEffect } from 'react';
import { Menu, Button } from '@hkarapetyan/react-component';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import InviteFriendsModal from '../InviteFriendsModal';

import styles from './Layout.module.css';
import { useThemeMode } from '../../context/ThemeContext';

const Sidebar: React.FC<{ language: string }> = () => {
    const { t } = useTranslation();
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const { getInternalUrl } = useLocalizedUrl();
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const { isDark } = useThemeMode();
    const location = useLocation();

    useEffect(() => {
        const pathname = location.pathname;
        if (
            pathname.includes('job-invitations') ||
            pathname.includes('matching-jobs') ||
            pathname.includes('saved-jobs') ||
            pathname.includes('liked-jobs')
        ) {
            setActiveDropdown('jobs');
        } else if (
            pathname.includes('matching-trainings') ||
            pathname.includes('liked-trainings')
        ) {
            setActiveDropdown('trainings');
        } else {
            setActiveDropdown(null);
        }
    }, [location.pathname]);

    const toggleDropdown = (key: string) => {
        setActiveDropdown((prev) => (prev === key ? null : key));
    };

    const isActiveRoute = (route: string) => {
        return location.pathname.includes(route);
    };

    return (
        <aside className={`${styles.sidebar} ${isDark() ? styles.darkMenu : ''}`}>
            <div>
                <Menu mode="vertical" className="br-0">
                    <Menu.Item
                        key="cv"
                        icon={<img src={isDark() ? Images.myCvDark : Images.myCv} alt="CV" />}
                        className={`${styles.sidebarItem} ${isActiveRoute('create-cv') ? styles.active : ''}`}
                    >
                        <Link to={getInternalUrl('create-cv')}>{t('myCv')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="history"
                        icon={
                            <img
                                src={isDark() ? Images.historyDark : Images.history}
                                alt="History"
                            />
                        }
                        className={`${styles.sidebarItem} ${isActiveRoute('history') ? styles.active : ''}`}
                    >
                        <Link to={getInternalUrl('history')}>{t('applicationHistory')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="letters"
                        icon={
                            <img
                                src={isDark() ? Images.lettersDark : Images.letters}
                                alt="Letters"
                            />
                        }
                        className={`${styles.sidebarItem} ${isActiveRoute('letters') ? styles.active : ''}`}
                    >
                        <Link to={getInternalUrl('letters')}>{t('myCoverLetters')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="jobs"
                        icon={<img src={isDark() ? Images.myJobsDark : Images.myJobs} alt="Jobs" />}
                        onClick={() => toggleDropdown('jobs')}
                        className={`${styles.sidebarItem} ${isActiveRoute('job-invitations') || isActiveRoute('matching-jobs') || isActiveRoute('saved-jobs') || isActiveRoute('liked-jobs') ? styles.active : ''}`}
                    >
                        <span>
                            <span>{t('myJobs')}</span>
                            <img
                                src={Images.arrow}
                                alt="Arrow"
                                className={`${styles.arrow} ${activeDropdown === 'jobs' ? styles.arrowOpen : ''}`}
                            />
                        </span>
                    </Menu.Item>
                    {activeDropdown === 'jobs' && (
                        <Menu.ItemGroup className={`${styles.childMenu} py-4`}>
                            <Menu.Item
                                key="job_invitations"
                                className={`${styles.sidebarItem} ${isActiveRoute('job-invitations') ? styles.active : ''}`}
                            >
                                <Link to={getInternalUrl('job-invitations')}>
                                    {t('jobInvitations')}
                                </Link>
                            </Menu.Item>
                            <Menu.Item
                                key="matching_jobs"
                                className={`${styles.sidebarItem} ${isActiveRoute('matching-jobs') ? styles.active : ''}`}
                            >
                                <Link to={getInternalUrl('matching-jobs')}>
                                    {t('matchingJobs')}
                                </Link>
                            </Menu.Item>
                            <Menu.Item
                                key="saved_jobs"
                                className={`${styles.sidebarItem} ${isActiveRoute('saved-jobs') ? styles.active : ''}`}
                            >
                                <Link to={getInternalUrl('saved-jobs')}>{t('savedJobs')}</Link>
                            </Menu.Item>
                            <Menu.Item
                                key="liked_jobs"
                                className={`${styles.sidebarItem} ${isActiveRoute('liked-jobs') ? styles.active : ''}`}
                            >
                                <Link to={getInternalUrl('liked-jobs')}>{t('likedJobs')}</Link>
                            </Menu.Item>
                        </Menu.ItemGroup>
                    )}
                    <Menu.Item
                        key="trainings"
                        icon={
                            <img
                                src={isDark() ? Images.myTrainingsDark : Images.myTrainings}
                                alt="Trainings"
                            />
                        }
                        onClick={() => toggleDropdown('trainings')}
                        className={`${styles.sidebarItem} ${isActiveRoute('matching-trainings') || isActiveRoute('liked-trainings') ? styles.active : ''}`}
                    >
                        <span>
                            <span>{t('myTrainings')}</span>
                            <img
                                src={Images.arrow}
                                alt="Arrow"
                                className={`${styles.arrow} ${activeDropdown === 'trainings' ? styles.arrowOpen : ''}`}
                            />
                        </span>
                    </Menu.Item>

                    {activeDropdown === 'trainings' && (
                        <Menu.ItemGroup className={`${styles.childMenu} py-4`}>
                            <Menu.Item
                                key="matching_trainings"
                                className={`${styles.sidebarItem} ${isActiveRoute('matching-trainings') ? styles.active : ''}`}
                            >
                                <Link to={getInternalUrl('matching-trainings')}>
                                    {t('matchingTrainings')}
                                </Link>
                            </Menu.Item>
                            <Menu.Item
                                key="liked_trainings"
                                className={`${styles.sidebarItem} ${isActiveRoute('liked-trainings') ? styles.active : ''}`}
                            >
                                <Link to={getInternalUrl('liked-trainings')}>
                                    {t('likedTrainings')}
                                </Link>
                            </Menu.Item>
                        </Menu.ItemGroup>
                    )}
                    <Menu.Item
                        key="subscriptions"
                        icon={
                            <img
                                src={isDark() ? Images.heartDark : Images.heart}
                                alt="Subscriptions"
                            />
                        }
                        className={`${styles.sidebarItem} ${isActiveRoute('subscriptions') ? styles.active : ''}`}
                    >
                        <Link to={getInternalUrl('subscriptions')}>{t('subscriptions')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="notifications"
                        icon={
                            <img
                                src={isDark() ? Images.notificationDark : Images.notification}
                                alt="Notifications"
                            />
                        }
                        className={`${styles.sidebarItem} ${isActiveRoute('notifications') ? styles.active : ''}`}
                    >
                        <Link to={getInternalUrl('notifications')}>{t('notifications')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="settings"
                        icon={
                            <img
                                src={isDark() ? Images.profileSettingsDark : Images.profileSettings}
                                alt="Settings"
                            />
                        }
                        className={`${styles.sidebarItem} ${isActiveRoute('settings') ? styles.active : ''}`}
                    >
                        <Link to={getInternalUrl('settings')}>{t('profileSettings')}</Link>
                    </Menu.Item>
                </Menu>
                <Button
                    block
                    className={styles.addButton}
                    onClick={() => setIsInviteModalOpen(true)}
                >
                    + {t('inviteFriends')}
                </Button>

                <InviteFriendsModal
                    open={isInviteModalOpen}
                    onClose={() => setIsInviteModalOpen(false)}
                />
            </div>
        </aside>
    );
};

export default Sidebar;
