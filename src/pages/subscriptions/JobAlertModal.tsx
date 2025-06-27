import React, { useState } from 'react';
import { Modal, Button, Row, Col, Typography } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import styles from './Subscriptions.module.css';
import { CategoryModal, CompanyModal, SkillModal } from './SubscriptionModals';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useClientApi } from '../../api/clientApi';
import message from '../../components/Message';
import { useThemeMode } from '../../context/ThemeContext';

interface JobAlertModalProps {
    onCancel: () => void;
    onSuccess?: () => void;
}

const JobAlertModal: React.FC<JobAlertModalProps> = ({ onCancel, onSuccess }) => {
    const { t } = useTranslation();
    const { Text } = Typography;
    const token = useThemeToken();
    const [activeModal, setActiveModal] = useState<string | null>(null);
    const { createFollows } = useClientApi();
    const { isDark } = useThemeMode();
    const handleSubmit = async (values: any) => {
        try {
            await createFollows({
                frequency: values.frequency,
                parent: values.type,
                ...(values.category && {
                    categories: Array.isArray(values.category)
                        ? values.category
                        : [values.category],
                }),
                ...(values.companies && {
                    companies: Array.isArray(values.companies)
                        ? values.companies
                        : [values.companies],
                }),
                ...(values.skills && {
                    skills: Array.isArray(values.skills) ? values.skills : [values.skills],
                }),
            });
            message.success(t('success'));
            setActiveModal(null);
            onSuccess?.();
            onCancel();
        } catch (error: any) {
            try {
                const errorString = error.toString().replace('Error: ', '');
                const parsedError = JSON.parse(errorString);
                message.error(parsedError[0]?.message);
            } catch (parseError) {}
        }
    };

    const showCategoryModal = () => setActiveModal('category');
    const showCompanyModal = () => setActiveModal('company');
    const showSkillModal = () => setActiveModal('skill');

    const handleModalCancel = () => setActiveModal(null);

    return (
        <>
            <Modal
                title={
                    <div>
                        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: '8px' }}>
                            {t('jobAlertTitle')}
                        </div>
                        <div
                            style={{
                                fontSize: 14,
                                color: '#888',
                                marginBottom: '12px',
                                fontWeight: '200',
                            }}
                        >
                            {t('jobAlertDescription')}
                        </div>
                    </div>
                }
                open={true}
                onCancel={onCancel}
                footer={null}
                width={800}
            >
                <Row justify="center" className={styles.subscriptionBlock}>
                    <Col xs={24} sm={12} md={8} className={styles.subModalCol}>
                        <Button
                            className={styles.subscriptionItem}
                            onClick={showCategoryModal}
                            style={{ background: token.colorBgBase }}
                        >
                            <img
                                src={isDark() ? Images.subCategoriesDark : Images.subCategories}
                                alt="Categories"
                                className={styles.subCatImg}
                            />
                            <Text className={styles.itemDesc}>{t('categories')}</Text>
                        </Button>
                    </Col>
                    <Col xs={24} sm={12} md={8} className={styles.subModalCol}>
                        <Button
                            className={styles.subscriptionItem}
                            onClick={showCompanyModal}
                            style={{ background: token.colorBgBase }}
                        >
                            <img
                                src={isDark() ? Images.subCompaniesDark : Images.subCompanies}
                                alt="Companies"
                                className={styles.subCatImg}
                            />
                            <Text className={styles.itemDesc}>{t('companies')}</Text>
                        </Button>
                    </Col>
                    <Col xs={24} sm={12} md={8} className={styles.subModalCol}>
                        <Button
                            className={styles.subscriptionItem}
                            onClick={showSkillModal}
                            style={{ background: token.colorBgBase }}
                        >
                            <img
                                src={isDark() ? Images.subSkillsDark : Images.subSkills}
                                alt="Skills"
                                className={styles.subCatImg}
                            />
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
