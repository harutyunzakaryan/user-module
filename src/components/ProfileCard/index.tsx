import React, { useContext, useState, useEffect } from 'react';
import { Card, Typography, Button, Avatar, Dropdown } from '@hkarapetyan/react-component';
import { UserOutlined, CameraOutlined, MoreOutlined } from '@ant-design/icons';
import styles from './ProfileCard.module.css';
import AvatarEditModal from '../AvatarEditModal';
import ProfileEditModal from '../ProfileEditModal';
import { AuthContext } from '../../context/AuthContext';
import { getImagePathFromString } from '../../utils/helper';
import { Images } from '../../assets/images';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../../store/hooks';

const { Text, Title } = Typography;

interface ProfileCardProps {
    name?: string;
    email?: string;
    phone?: string;
    onAddClick?: () => void;
}

const CURRENCY_MAP: { [key: number]: string } = {
    4: 'AMD',
    3: 'RUB',
    2: 'USD',
    1: 'EUR',
};

const JOB_TYPE_MAP: { [key: string]: string } = {
    '1': 'fullTime',
    '2': 'partTime',
    '5': 'fixedTermContract',
    '6': 'other',
    '7': 'tender',
};

const CAN_START_MAP: { [key: string]: string } = {
    '1': 'jobOption1',
    '3': 'jobOption2',
    '4': 'jobOption3',
};

const ProfileCard: React.FC<ProfileCardProps> = ({ onAddClick }) => {
    const authContext = useContext(AuthContext);
    const user = useAppSelector((state) => state.auth.user);
    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState<any>('');
    const [selectedView, setSelectedView] = useState<'personal' | 'contact' | 'supplemental'>(
        'contact',
    );
    const [isProfileEditModalOpen, setIsProfileEditModalOpen] = useState(false);
    const { t } = useTranslation();

    useEffect(() => {
        const profileImage = user?.profile_image;
        if (profileImage) {
            const fullUrl = profileImage.startsWith('http')
                ? profileImage
                : getImagePathFromString(profileImage);
            setAvatarUrl(fullUrl);
        }
    }, [user]);

    const handleAvatarClick = () => {
        setIsAvatarModalOpen(true);
    };

    const handleAvatarSave = (imageData: any) => {
        setAvatarUrl(imageData);
        setIsAvatarModalOpen(false);
    };

    const handleMenuClick = ({ key }: { key: string }) => {
        if (key === '1') {
            setSelectedView('personal');
            setIsProfileEditModalOpen(true);
        } else if (key === '2') {
            setSelectedView('contact');
            setIsProfileEditModalOpen(true);
        } else if (key === '3') {
            setSelectedView('supplemental');
            setIsProfileEditModalOpen(true);
        }
    };

    return (
        <>
            <Card className={styles.profileCard}>
                <div className={styles.dropdownWrapper}>
                    {user?.first_name && (
                        <Dropdown
                            menu={{
                                items: [
                                    {
                                        key: '1',
                                        label: t('personalInformation'),
                                    },
                                    {
                                        key: '2',
                                        label: t('contactInformation'),
                                    },
                                    {
                                        key: '3',
                                        label: t('supplemental'),
                                    },
                                ],
                                onClick: handleMenuClick,
                            }}
                            trigger={['click']}
                            placement="bottomRight"
                            overlayStyle={{ marginTop: '8px' }}
                        >
                            <MoreOutlined className={styles.moreIcon} />
                        </Dropdown>
                    )}

                    {!user?.first_name && (
                        <Button size="small" type="primary" ghost onClick={onAddClick}>
                            + {t('add')}
                        </Button>
                    )}
                </div>
                <div className={styles.profileContent}>
                    <div
                        className={`${styles.avatarContainer} ${!avatarUrl ? styles.noAvatar : ''}`}
                        onClick={handleAvatarClick}
                    >
                        <Avatar
                            size={120}
                            icon={!avatarUrl && <UserOutlined />}
                            src={avatarUrl || undefined}
                            style={{ borderRadius: 5 }}
                        />
                        <div className={styles.cameraIconOverlay}>
                            <CameraOutlined />
                        </div>
                    </div>
                    <div className={styles.userInfo}>
                        <Text className={styles.userName}>
                            {user?.first_name} {user?.last_name}
                        </Text>
                        <Text className="mb-4" strong>
                            {user?.headline}
                        </Text>
                        <div className={styles.threeColumns}>
                            {/* First Column - Contact Information */}
                            <div className={styles.firstColumn}>
                                <div className={styles.columnItem}>
                                    <img className="mr-6" src={Images.smallMailOutlined} />
                                    <Text className="fs-12">{user?.email || ''}</Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <img className="mr-6" src={Images.smallPhoneOutlined} />
                                    <Text className="fs-12">{user?.phone || ''}</Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <div className="d-flex gap-10 cursor-pointer">
                                        {user?.facebook_profile && (
                                            <span>
                                                <a href={user?.facebook_profile} target="_blank">
                                                    <img
                                                        src={Images.smallFacebook}
                                                        alt="Facebook"
                                                    />
                                                </a>
                                            </span>
                                        )}
                                        {user?.twitter_profile && (
                                            <span>
                                                <a href={user?.twitter_profile} target="_blank">
                                                    <img src={Images.smallTwitter} alt="Twitter" />
                                                </a>
                                            </span>
                                        )}
                                        {user?.instagram_profile && (
                                            <span>
                                                <a href={user?.instagram_profile} target="_blank">
                                                    <img
                                                        src={Images.smallInstagram}
                                                        alt="Instagram"
                                                    />
                                                </a>
                                            </span>
                                        )}
                                        {user?.linkedin_profile && (
                                            <span>
                                                <a href={user?.linkedin_profile} target="_blank">
                                                    <img
                                                        src={Images.smallLinkedin}
                                                        alt="Linkedin"
                                                    />
                                                </a>
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Second Column - Personal Information */}
                            <div className={styles.secondColumn}>
                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.smallUserOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('age')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {calculateAge(user?.date_of_birth)}
                                    </Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img
                                            className="mr-6"
                                            src={Images.smallClockCircleOutlined}
                                        />
                                        <Text strong className="fs-12">
                                            {t('jobType')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {getJobTypeText(user?.job_type, t)}
                                    </Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.smallHourglassOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('getToWork')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {getCanStartText(user?.can_start, t)}
                                    </Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.smallIdcardOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('drivelicense')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {user?.driving_license ? t('yes') : t('no')}
                                    </Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.smallHomeOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('readyToRelocate')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {user?.ready_to_relocate ? t('yes') : t('no')}
                                    </Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.smallCarOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('businessTrips')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {user?.ready_for_business_trips === 1 ? t('yes') : t('no')}
                                    </Text>
                                </div>
                            </div>

                            {/* Third Column - Location and Salary */}
                            <div className={styles.thirdColumn}>
                                <div className={styles.columnItem}>
                                    <Text>
                                        <img
                                            className="mr-6"
                                            src={Images.smallEnvironmentOutlined}
                                        />
                                        <Text className="fs-12" strong>
                                            {t('currentlyLocated')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">{user?.address || ''}</Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.smallFlagOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('residentialAddress')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">{user?.current_address || ''}</Text>
                                </div>

                                <div className={styles.columnItem}>
                                    <Text>
                                        <img className="mr-6" src={Images.dollarOutlined} />
                                        <Text className="fs-12" strong>
                                            {t('salary')}:{' '}
                                        </Text>
                                    </Text>
                                    <Text className="fs-12">
                                        {user?.salary || ''}
                                        {user?.salary_currency &&
                                            ` (${CURRENCY_MAP[user?.salary_currency || 0] || ''})`}
                                    </Text>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            <AvatarEditModal
                isOpen={isAvatarModalOpen}
                onClose={() => setIsAvatarModalOpen(false)}
                onSave={handleAvatarSave}
                imageUrl={avatarUrl || ''}
            />

            <ProfileEditModal
                isOpen={isProfileEditModalOpen}
                onClose={() => setIsProfileEditModalOpen(false)}
                onSubmit={() => {
                    setIsProfileEditModalOpen(false);
                }}
                initialStep={
                    selectedView === 'personal'
                        ? 0
                        : selectedView === 'contact'
                          ? 1
                          : selectedView === 'supplemental'
                            ? 2
                            : 0
                }
                user={user}
                singleCaseMode={true}
            />
        </>
    );
};

export default ProfileCard;

const getCanStartText = (canStartValue: string | number | undefined, t: any): string => {
    return t(CAN_START_MAP[canStartValue?.toString() || ''] || '');
};

const calculateAge = (dateOfBirth: string | undefined): string => {
    if (!dateOfBirth) return '';

    const birthDate = new Date(dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age.toString();
};

const getJobTypeText = (jobType: string | number | undefined, t: any): string => {
    return t(JOB_TYPE_MAP[jobType?.toString() || ''] || '');
};
