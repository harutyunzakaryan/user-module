import React, { useContext, useState, useEffect } from 'react';
import { Card, Typography, Button, Avatar, Dropdown } from 'antd';
import { UserOutlined, CameraOutlined, MoreOutlined } from '@ant-design/icons';
import styles from './ProfileCard.module.css';
import AvatarEditModal from '../AvatarEditModal';
import { AuthContext } from '../../context/AuthContext';
import { getImagePathFromString } from '../../utils/helper';
import { Images } from '../../assets/images';
import { useTranslation } from 'react-i18next';

const { Text, Title } = Typography;

interface ProfileCardProps {
    name?: string;
    email?: string;
    phone?: string;
    onAddClick?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ onAddClick }) => {
    const authContext = useContext(AuthContext);
    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState<any>('');
    const [selectedView, setSelectedView] = useState<'personal' | 'contact'>('contact');
    const { t } = useTranslation();

    useEffect(() => {
        const profileImage = authContext?.authData?.user?.profile_image;
        if (profileImage) {
            const fullUrl = profileImage.startsWith('http')
                ? profileImage
                : getImagePathFromString(profileImage);
            setAvatarUrl(fullUrl);
        }
    }, [authContext]);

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
        } else if (key === '2') {
            setSelectedView('contact');
        }
    };

    return (
        <>
            <Card className={styles.profileCard}>
                <div className={styles.dropdownWrapper}>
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
                            ],
                            onClick: handleMenuClick,
                        }}
                        trigger={['click']}
                        placement="bottomRight"
                        overlayStyle={{ marginTop: '8px' }}
                    >
                        <MoreOutlined className={styles.moreIcon} />
                    </Dropdown>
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
                            style={{ borderRadius: 0 }}
                        />
                        <div className={styles.cameraIconOverlay}>
                            <CameraOutlined />
                        </div>
                    </div>
                    <div className={styles.userInfo}>
                        <Title level={5}>
                            {authContext?.authData?.user?.first_name}{' '}
                            {authContext?.authData?.user?.last_name}
                        </Title>
                        <div className={styles.threeColumns}>
                            <div className={styles.secondColumn}>
                                {selectedView === 'personal' ? (
                                    <div className={`${styles.secondColumnBlock}`}>
                                      <div style={{display:'flex', flexDirection:'column', paddingRight:'20px'}}>
                                      <Text>
                                            <img className="mr-6" src={Images.smallUserOutlined} />
                                            <Text strong>{t('age')}: </Text>
                                            {authContext?.authData?.user?.age || ''}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallClockCircleOutlined} />
                                            <Text strong>{t('jobType')}: </Text>
                                            {authContext?.authData?.user?.job_type || ''}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallHourglassOutlined} />
                                            <Text strong>{t('getToWork')}: </Text>
                                            {authContext?.authData?.user?.can_start || ''}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallIdcardOutlined} />
                                            <Text strong>{t('drivelicense')}: </Text>
                                            {authContext?.authData?.user?.has_driving_license
                                                ? t('yes')
                                                : t('no') }
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallHomeOutlined} />
                                            <Text strong>{t('readyToRelocate')}: </Text>
                                            {authContext?.authData?.user?.ready_to_relocate ? t('yes') : t('no')}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallCarOutlined} />
                                            <Text strong>{t('businessTrips')}: </Text>
                                            {authContext?.authData?.user?.accepts_business_trips
                                                ? t('yes')
                                                : t('no') }
                                        </Text>

                                      </div>

                                      <div style={{display:'flex', flexDirection:'column'}}>
                                        <Text>
                                            <img className="mr-6" src={Images.smallEnvironmentOutlined} />
                                            <Text strong>{t('currentlyLocated')}: </Text>
                                            {authContext?.authData?.user?.current_location ||
                                                ''}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallFlagOutlined} />
                                            <Text strong>{t('residentialAddress')}: </Text>
                                            {authContext?.authData?.user?.residential_address ||
                                                ''}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.dollarOutlined} />
                                            <Text strong>{t('salary')}: </Text>
                                            {authContext?.authData?.user?.salary || ''}
                                            {authContext?.authData?.user?.salary_currency && 
                                                ` (${authContext?.authData?.user?.salary_currency === 1 ? 'USD' : 
                                                  authContext?.authData?.user?.salary_currency === 2 ? 'AMD' : 
                                                  authContext?.authData?.user?.salary_currency === 3 ? 'EUR' : 'USD'})`
                                            }
                                        </Text>
                                            </div>            
                                    </div>
                                ) : (
                                    <>
                                        <Text>
                                            <img className="mr-6" src={Images.smallMailOutlined} />
                                            <Text strong>{t('email')}: </Text>
                                            {authContext?.authData?.user?.email || ''}
                                        </Text>
                                        <Text>
                                            <img className="mr-6" src={Images.smallPhoneOutlined} />
                                            <Text strong>{t('phoneNumber')}: </Text>
                                            {authContext?.authData?.user?.phone || ''}
                                        </Text>
                                        <div className="d-flex gap-10 mt-6 cursor-pointer">
                                            {authContext?.authData?.user?.facebook_profile && (
                                                <span>
                                                    <a href={authContext?.authData?.user?.facebook_profile} target='_blank'>
                                                        <img src={Images.smallFacebook} alt="Facebook" />
                                                    </a>
                                                </span>
                                            )}
                                            {authContext?.authData?.user?.twitter_profile && (
                                                <span>
                                                      <a href={authContext?.authData?.user?.twitter_profile} target='_blank'>
                                                    <img src={Images.smallTwitter} alt="Twitter" />
                                                    </a>
                                                </span>
                                            )}
                                            {authContext?.authData?.user?.instagram_profile && (
                                                <span>
                                                          <a href={authContext?.authData?.user?.instagram_profile} target='_blank'>
                                                    <img src={Images.smallInstagram} alt="Instagram" />
                                                    </a>
                                                </span>
                                            )}
                                            {authContext?.authData?.user?.linkedin_profile && (
                                                <span>
                                                      <a href={authContext?.authData?.user?.linkedin_profile} target='_blank'>
                                                    <img src={Images.smallLinkedin} alt="Linkedin" />
                                                    </a>
                                                </span>
                                            )}
                                         </div>
                                    </>
                                )}
                            </div>
                      
                        </div>
                    </div>

                    { !authContext?.authData?.user?.first_name && 
                          <Button type="primary" ghost onClick={onAddClick}>
                          + {t('add')}
                      </Button>
                    }            
              
                </div>
            </Card>

            <AvatarEditModal
                isOpen={isAvatarModalOpen}
                onClose={() => setIsAvatarModalOpen(false)}
                onSave={handleAvatarSave}
                imageUrl={avatarUrl || ''}
            />
        </>
    );
};

export default ProfileCard;
