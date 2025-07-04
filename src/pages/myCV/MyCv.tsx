import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Typography, Card, Button } from 'antd';
import { Images } from '../../assets/images';
import ProfileCard from '../../components/ProfileCard';
import styles from './MyCV.module.css';
import { useTranslation } from 'react-i18next';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import ProfileEditModal from '../../components/ProfileEditModal';

interface ProfileFormValues {
    firstName: string;
    lastName: string;
    headline: string;
    email: string;
    phone: string;
    hidePhoneFromCV: boolean;
    linkedin?: string;
    behance?: string;
    dribbble?: string;
    facebook?: string;
    instagram?: string;
    dateOfBirth?: string;
    jobType?: 'fullTime' | 'partTime' | 'contract';
    hideFromCV: boolean;
    startTime?: string[];
    drivingLicense?: string[];
    readyToRelocate?: string[];
    readyForBusinessTrips?: string[];
    registration?: {
        country?: string;
        city?: string;
        address?: string;
    };
}

const MyCV: React.FC = () => {
    const navigate = useNavigate();
    const { Text } = Typography;
    const { t } = useTranslation();
    const { getInternalUrl } = useLocalizedUrl();
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const handleProfileAdd = () => {
        setIsProfileModalOpen(true);
    };

    const handleProfileModalClose = () => {
        setIsProfileModalOpen(false);
    };

    const handleProfileSubmit = (values: ProfileFormValues) => {
        console.log('Profile values:', values);
        setIsProfileModalOpen(false);
    };

    return (
        <div className={styles.container}>
            <ProfileCard onAddClick={handleProfileAdd} />
            <ProfileEditModal
                isOpen={isProfileModalOpen}
                onClose={handleProfileModalClose}
                onSubmit={handleProfileSubmit}
            />
            <Row gutter={[16, 16]} className={styles.optionsContainer}>
                <Col xs={24} md={12} lg={12}>
                    <Card className={styles.optionCard} bordered={true}>
                        <div className={styles.cardContent}>
                            <img
                                src={Images.createCv}
                                alt="Create CV"
                                className={styles.cardIcon}
                            />
                            <Text strong className={styles.cardTitle}>
                                {t('createCV')}
                            </Text>
                            <Text type="secondary">{t('createCVdesc')}</Text>
                            <Button onClick={() => navigate(getInternalUrl('create-cv'))}>
                                {t('create')}
                            </Button>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} md={12} lg={12}>
                    <Card className={styles.optionCard} bordered={true}>
                        <div className={styles.cardContent}>
                            <img
                                src={Images.importPdf}
                                alt="Import PDF"
                                className={styles.cardIcon}
                            />
                            <Text strong className={styles.cardTitle}>
                                {t('importPdf')}
                            </Text>
                            <Text type="secondary">Lorem ipsum dolor sit amet, consectetur</Text>
                            <Button onClick={() => navigate('/import-cv')}>Import</Button>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default MyCV;
