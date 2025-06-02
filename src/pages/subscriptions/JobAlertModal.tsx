import React, { useState } from 'react';
import { Modal, Button, Row, Col, Typography } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import styles from './Subscriptions.module.css';
import { CategoryModal, CompanyModal, SkillModal } from './SubscriptionModals';
import { useThemeToken } from '../../hooks/useThemeToken';

interface JobAlertModalProps {
    onCancel: () => void;
}

const JobAlertModal: React.FC<JobAlertModalProps> = ({ onCancel }) => {
    const { t } = useTranslation();
    const { Text } = Typography;
    const token = useThemeToken();
    const [activeModal, setActiveModal] = useState<'category' | 'company' | 'skill' | null>(null);

    const handleSubmit = (values: any) => {
        console.log('Form values:', values);
        // TODO: Implement API call to save subscription
        setActiveModal(null);
    };

    if (activeModal === 'category') {
        return <CategoryModal onCancel={() => setActiveModal(null)} onSubmit={handleSubmit} />;
    }

    if (activeModal === 'company') {
        return <CompanyModal onCancel={() => setActiveModal(null)} onSubmit={handleSubmit} />;
    }

    if (activeModal === 'skill') {
        return <SkillModal onCancel={() => setActiveModal(null)} onSubmit={handleSubmit} />;
    }

    return (
        <Modal
            title={t('jobAlertDescription')}
            open={true}
            onCancel={onCancel}
            footer={null}
            width={800}
        >
            <Text>{t('jobAlertDescription')}</Text>
            <Row justify="center" gutter={[16, 16]} className={styles.subscriptionBlock}>
                <Col xs={24} sm={12} md={8}>
                    <button
                        className={styles.subscriptionItem}
                        onClick={() => setActiveModal('category')}
                        style={{ background: token.colorBgBase }}
                    >
                        <img src={Images.subCategories} alt="Categories" />
                        <Text className={styles.itemDesc}>{t('categories')}</Text>
                    </button>
                </Col>
                <Col xs={24} sm={12} md={8}>
                    <button
                        className={styles.subscriptionItem}
                        onClick={() => setActiveModal('company')}
                        style={{ background: token.colorBgBase }}
                    >
                        <img src={Images.subCompanies} alt="Companies" />
                        <Text className={styles.itemDesc}>{t('companies')}</Text>
                    </button>
                </Col>
                <Col xs={24} sm={12} md={8}>
                    <button
                        className={styles.subscriptionItem}
                        onClick={() => setActiveModal('skill')}
                        style={{ background: token.colorBgBase }}
                    >
                        <img src={Images.subSkills} alt="Skills" />
                        <Text className={styles.itemDesc}>{t('skills')}</Text>
                    </button>
                </Col>
            </Row>
        </Modal>
    );
};

export default JobAlertModal;
