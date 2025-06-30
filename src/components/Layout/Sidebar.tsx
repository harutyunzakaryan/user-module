import React, { useState } from 'react';
import { Menu, Button } from '@hkarapetyan/react-component';
import { Link } from 'react-router-dom';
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
    const toggleDropdown = (key: string) => {
        setActiveDropdown((prev) => (prev === key ? null : key));
    };

    return (
        <aside className={styles.sidebar}>
            <div>
                <Menu mode="vertical" className="br-0">
                    <Menu.Item
                        key="cv"
                        icon={<img src={isDark() ? Images.myCvDark : Images.myCv} alt="CV" />}
                        className={styles.sidebarItem}
                    >
                        <Link to={getInternalUrl('my-cv')}>{t('myCv')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="history"
                        icon={
                            <img
                                src={isDark() ? Images.historyDark : Images.history}
                                alt="History"
                            />
                        }
                        className={styles.sidebarItem}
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
                        className={styles.sidebarItem}
                    >
                        <Link to={getInternalUrl('letters')}>{t('myCoverLetters')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="jobs"
                        icon={<img src={isDark() ? Images.myJobsDark : Images.myJobs} alt="Jobs" />}
                        onClick={() => toggleDropdown('jobs')}
                        className={styles.sidebarItem}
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
                            <Menu.Item key="job_invitations" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('job-invitations')}>
                                    {t('jobInvitations')}
                                </Link>
                            </Menu.Item>
                            <Menu.Item key="matching_jobs" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('matching-jobs')}>
                                    {t('matchingJobs')}
                                </Link>
                            </Menu.Item>
                            <Menu.Item key="saved_jobs" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('saved-jobs')}>{t('savedJobs')}</Link>
                            </Menu.Item>
                            <Menu.Item key="liked_jobs" className={styles.sidebarItem}>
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
                        className={styles.sidebarItem}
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
                            <Menu.Item key="matching_trainings" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('matching-trainings')}>
                                    {t('matchingTrainings')}
                                </Link>
                            </Menu.Item>
                            <Menu.Item key="liked_trainings" className={styles.sidebarItem}>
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
                        className={styles.sidebarItem}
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
                        className={styles.sidebarItem}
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
                        className={styles.sidebarItem}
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
