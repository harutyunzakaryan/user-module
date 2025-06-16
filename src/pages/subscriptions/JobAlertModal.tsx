import React, { useState } from 'react';
import { Modal, Button, Row, Col, Typography } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import styles from './Subscriptions.module.css';
import { CategoryModal, CompanyModal, SkillModal } from './SubscriptionModals';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useClientApi } from '../../api/clientApi';
import { message } from '@hkarapetyan/react-component';

interface FormValues {
    categories?: number[];
    companies?: number[];
    skills?: number[];
    frequency: number;
}

interface JobAlertModalProps {
    onCancel: () => void;
}

const JobAlertModal: React.FC<JobAlertModalProps> = ({ onCancel }) => {
    const { t } = useTranslation();
    const { Text } = Typography;
    const token = useThemeToken();
    const [activeModal, setActiveModal] = useState<string | null>(null);
    const { createFollows } = useClientApi();

    const handleSubmit = async (values: FormValues & { type: number }) => {
        try {
            await createFollows({
                frequency: values.frequency,
                parent: values.type,
                ...(values.categories && {
                    categories: Array.isArray(values.categories)
                        ? values.categories.join(',')
                        : String(values.categories),
                }),
                ...(values.companies && {
                    companies: Array.isArray(values.companies)
                        ? values.companies.join(',')
                        : String(values.companies),
                }),
                ...(values.skills && {
                    skills: Array.isArray(values.skills)
                        ? values.skills.join(',')
                        : String(values.skills),
                }),
            });
            message.success(t('subscriptionCreated'));
            setActiveModal(null);
            onCancel();
        } catch (error) {
            console.error('Failed to create subscription:', error);
            message.error(t('failedToCreate'));
        }
    };

    const showCategoryModal = () => setActiveModal('category');
    const showCompanyModal = () => setActiveModal('company');
    const showSkillModal = () => setActiveModal('skill');

    const handleModalCancel = () => setActiveModal(null);

    return (
        <>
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
                        <Button
                            className={styles.subscriptionItem}
                            onClick={showCategoryModal}
                            style={{ background: token.colorBgBase }}
                        >
                            <img src={Images.subCategories} alt="Categories" />
                            <Text className={styles.itemDesc}>{t('categories')}</Text>
                        </Button>
                    </Col>
                    <Col xs={24} sm={12} md={8}>
                        <Button
                            className={styles.subscriptionItem}
                            onClick={showCompanyModal}
                            style={{ background: token.colorBgBase }}
                        >
                            <img src={Images.subCompanies} alt="Companies" />
                            <Text className={styles.itemDesc}>{t('companies')}</Text>
                        </Button>
                    </Col>
                    <Col xs={24} sm={12} md={8}>
                        <Button
                            className={styles.subscriptionItem}
                            onClick={showSkillModal}
                            style={{ background: token.colorBgBase }}
                        >
                            <img src={Images.subSkills} alt="Skills" />
                            <Text className={styles.itemDesc}>{t('skills')}</Text>
                        </Button>
                    </Col>
                </Row>
            </Modal>

            {activeModal === 'category' && (
                <CategoryModal onCancel={handleModalCancel} onSubmit={handleSubmit} />
            )}
            {activeModal === 'company' && (
                <CompanyModal onCancel={handleModalCancel} onSubmit={handleSubmit} />
            )}
            {activeModal === 'skill' && (
                <SkillModal onCancel={handleModalCancel} onSubmit={handleSubmit} />
            )}
        </>
    );
};

export default JobAlertModal;
