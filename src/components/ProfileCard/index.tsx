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
                            <div className={styles.firstColumn}>
                                <Text strong>{authContext?.authData?.user?.headline}</Text>
                                <Text type="secondary">
                                    <img src={Images.smallMailOutlined} />{' '}
                                    {authContext?.authData?.user?.email}
                                </Text>
                                <Text type="secondary">
                                    <img src={Images.smallPhoneOutlined} />{' '}
                                    {authContext?.authData?.user?.phone}
                                </Text>
                                <div className="d-flex gap-10 mt-6 cursor-pointer">
                                    <span>
                                        <img src={Images.smallFacebook} alt="Facebook" />
                                    </span>
                                    <span>
                                        <img src={Images.smallLinkedin} alt="Linkedin" />
                                    </span>
                                    <span>
                                        <img src={Images.smallInstagram} alt="Instagram" />
                                    </span>
                                    <span>
                                        <img src={Images.smallTwitter} alt="Twitter" />
                                    </span>
                                </div>
                            </div>
                            <div className={styles.secondColumn}>
                                <Text>
                                    <img className="mr-6" src={Images.smallUserOutlined} />
                                    <Text strong>{t('age')}: </Text>
                                    {authContext?.authData?.user?.age || 20}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.smallClockCircleOutlined} />
                                    <Text strong>{t('jobType')}: </Text>
                                    {authContext?.authData?.user?.job_type || 'Part time'}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.smallHourglassOutlined} />
                                    <Text strong>I'll get to work: </Text>
                                    {authContext?.authData?.user?.start_date || 'Within 1 month'}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.smallIdcardOutlined} />
                                    <Text strong>Driving license: </Text>
                                    {authContext?.authData?.user?.has_driving_license
                                        ? 'Yes'
                                        : 'No'}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.smallHomeOutlined} />
                                    <Text strong>Ready to relocate: </Text>
                                    {authContext?.authData?.user?.ready_to_relocate ? 'Yes' : 'No'}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.smallCarOutlined} />
                                    <Text strong>Business trips: </Text>
                                    {authContext?.authData?.user?.accepts_business_trips
                                        ? 'Yes'
                                        : 'No'}
                                </Text>
                            </div>
                            <div className={styles.thirdColumn}>
                                <Text>
                                    <img className="mr-6" src={Images.smallEnvironmentOutlined} />
                                    <Text strong>Currently located: </Text>
                                    {authContext?.authData?.user?.current_location ||
                                        '24 Azatutyan Ave, Yerevan, Armenia'}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.smallFlagOutlined} />
                                    <Text strong>Residential address: </Text>
                                    {authContext?.authData?.user?.residential_address ||
                                        '24 Azatutyan Ave, Yerevan, Armenia'}
                                </Text>
                                <Text>
                                    <img className="mr-6" src={Images.dollarOutlined} />
                                    <Text strong>Salary: </Text>
                                    {authContext?.authData?.user?.salary || '100 USD a week'}
                                </Text>
                            </div>
                        </div>
                    </div>

                    <Button type="primary" ghost onClick={onAddClick}>
                        + {t('add')}
                    </Button>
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
