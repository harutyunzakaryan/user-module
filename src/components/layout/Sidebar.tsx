import React, {useState} from 'react';
import {Menu, Button} from '@hkarapetyan/react-component';
import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {DownOutlined} from '@ant-design/icons';
import {Images} from '../../assets/images';
import {useLocalizedUrl} from "../../hooks/useLocalizedUrl";

import styles from './Layout.module.css';

const Sidebar: React.FC<{ language: string }> = () => {
    const {t} = useTranslation();
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const {getInternalUrl} = useLocalizedUrl();
    const toggleDropdown = (key: string) => {
        setActiveDropdown(prev => (prev === key ? null : key));
    };

    return (
        <aside className={styles.sidebar}>
            <div>
                <Menu mode="vertical" style={{borderRight: 0}}>
                    <Menu.Item key="cv" icon={<img src={Images.myCv} alt="CV"/>} className={styles.sidebarItem}>
                        <Link to={getInternalUrl('my-cv')}>{t('myCv')}</Link>
                    </Menu.Item>
                    <Menu.Item key="history" icon={<img src={Images.history} alt="History"/>}
                               className={styles.sidebarItem}>
                        <Link to={getInternalUrl('history')}>{t('applicationHistory')}</Link>
                    </Menu.Item>
                    <Menu.Item key="letters" icon={<img src={Images.letters} alt="Letters"/>}
                               className={styles.sidebarItem}>
                        <Link to={getInternalUrl('letters')}>{t('myCoverLetters')}</Link>
                    </Menu.Item>
                    <Menu.Item
                        key="jobs"
                        icon={<img src={Images.myJobs} alt="Jobs"/>}
                        onClick={() => toggleDropdown('jobs')}
                        className={styles.sidebarItem}
                    >
                      <span>
                        <span>{t('myJobs')}</span>
                        <DownOutlined
                            className={`${styles.arrow} ${activeDropdown === 'jobs' ? styles.arrowOpen : ''}`}
                        />
                      </span>
                    </Menu.Item>
                    {activeDropdown === 'jobs' && (
                        <Menu.ItemGroup className={styles.childMenu}>
                            <Menu.Item key="job_invitations" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('job-invitations')}>{t('jobInvitations')}</Link>
                            </Menu.Item>
                            <Menu.Item key="matching_jobs" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('matching-jobs')}>{t('matchingJobs')}</Link>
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
                        icon={<img src={Images.myTrainings} alt="Trainings"/>}
                        onClick={() => toggleDropdown('trainings')}
                        className={styles.sidebarItem}
                    >
                          <span>
                              <span>{t('myTrainings')}</span>
                              <DownOutlined
                                  className={`${styles.arrow} ${activeDropdown === 'trainings' ? styles.arrowOpen : ''}`}
                              />
                          </span>
                    </Menu.Item>

                    {activeDropdown === 'trainings' && (
                        <Menu.ItemGroup className={styles.childMenu}>
                            <Menu.Item key="matching_trainings" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('matching-trainings')}>{t('matchingTrainings')}</Link>
                            </Menu.Item>
                            <Menu.Item key="liked_trainings" className={styles.sidebarItem}>
                                <Link to={getInternalUrl('liked-trainings')}>{t('likedTrainings')}</Link>
                            </Menu.Item>
                        </Menu.ItemGroup>
                    )}
                    <Menu.Item key="subscriptions" icon={<img src={Images.heart} alt="Subscriptions"/>}
                               className={styles.sidebarItem}>
                        <Link to={getInternalUrl('subscriptions')}>{t('subscriptions')}</Link>
                    </Menu.Item>
                    <Menu.Item key="notifications" icon={<img src={Images.notification} alt="Notifications"/>}
                               className={styles.sidebarItem}>
                        <Link to={getInternalUrl('notifications')}>{t('notifications')}</Link>
                    </Menu.Item>
                    <Menu.Item key="settings" icon={<img src={Images.profileSettings} alt="Settings"/>}
                               className={styles.sidebarItem}>
                        <Link to={getInternalUrl('settings')}>{t('profileSettings')}</Link>
                    </Menu.Item>
                </Menu>
                <Button block className={styles.addButton}>
                    + {t('inviteFriends')}
                </Button>
            </div>
        </aside>
    );
};

export default Sidebar;
