import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Typography, Card, Button } from 'antd';
import { Images } from '../../assets/images';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import styles from './MyCV.module.css';
import { useTranslation } from 'react-i18next';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';

const MyCV: React.FC = () => {
    const navigate = useNavigate();
    const { Text } = Typography;
    const { t } = useTranslation();
    const { getInternalUrl } = useLocalizedUrl();
    const handleProfileAdd = () => {
        // Handle profile edit here
        console.log('Edit profile clicked');
    };

    return (
        <div className={styles.container}>
            <ProfileCard onAddClick={handleProfileAdd} />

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
                            <Text type="secondary">Lorem ipsum dolor sit amet, consectetur</Text>
                            <Button onClick={() => navigate(getInternalUrl('create-cv'))}>Create</Button>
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
