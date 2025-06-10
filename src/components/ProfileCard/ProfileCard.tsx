import React, { useContext, useState, useEffect } from 'react';
import { Card, Typography, Button, Avatar } from 'antd';
import { UserOutlined, CameraOutlined } from '@ant-design/icons';
import styles from './ProfileCard.module.css';
import AvatarEditModal from '../AvatarEditModal/AvatarEditModal';
import { AuthContext } from '../../context/AuthContext';
import { getImagePathFromString } from '../../utils/helper';

const { Text } = Typography;

interface ProfileCardProps {
    name?: string;
    email?: string;
    phone?: string;
    onAddClick?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
    name = 'Name Surname',
    email = 'namesurname1@gmail.com',
    phone = '+374 000 12 34 56',
    onAddClick,
}) => {
    const authContext = useContext(AuthContext);
    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState<any>('');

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
                        <Text strong>{name}</Text>
                        <Text>{email}</Text>
                        <Text>{phone}</Text>
                    </div>
                    <Button type="primary" ghost onClick={onAddClick}>
                        + Add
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
