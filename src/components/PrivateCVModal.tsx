import React, { useState } from 'react';
import { Modal, Typography, Button, Switch, Form } from 'antd';
import { CloseOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import styles from './PrivateCVModal.module.css';
import { useTranslation } from 'react-i18next';

interface PrivateCVModalProps {
    open: boolean;
    onClose: () => void;
    onTogglePrivacy: (isPrivate: boolean) => void;
    isPrivate: boolean;
}

const PrivateCVModal: React.FC<PrivateCVModalProps> = ({ 
    open, 
    onClose, 
    onTogglePrivacy, 
    isPrivate 
}) => {
    const { Text, Title } = Typography;
    const { t } = useTranslation();
    const [form] = Form.useForm();

    const handleTogglePrivacy = (checked: boolean) => {
        onTogglePrivacy(checked);
    };

    const handleSave = () => {
        form.validateFields().then(() => {
            onClose();
        });
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closeIcon={<CloseOutlined />}
            width={500}
            className={styles.modal}
            title={
                <div className={styles.titleContainer}>
                    <LockOutlined className={styles.lockIcon} />
                    <span>CV Privacy Settings</span>
                </div>
            }
        >
            <div className={styles.content}>
                <div className={styles.header}>
                    <Title level={4} className={styles.mainTitle}>
                        Control your CV visibility
                    </Title>
                    <Text className={styles.description}>
                        Choose who can see your CV and personal information
                    </Text>
                </div>

                <div className={styles.privacySection}>
                    <div className={styles.privacyHeader}>
                        <div className={styles.privacyInfo}>
                            <Text strong>Private CV</Text>
                            <Text type="secondary" className={styles.privacyDescription}>
                                {isPrivate 
                                    ? 'Your CV is currently private and only visible to you'
                                    : 'Your CV is currently public and visible to everyone'
                                }
                            </Text>
                        </div>
                        <Switch 
                            checked={isPrivate}
                            onChange={handleTogglePrivacy}
                            className={styles.privacySwitch}
                        />
                    </div>
                </div>

                <div className={styles.features}>
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>
                            {isPrivate ? <LockOutlined /> : <UnlockOutlined />}
                        </div>
                        <div className={styles.featureContent}>
                            <Text strong>Privacy Control</Text>
                            <Text type="secondary">
                                {isPrivate 
                                    ? 'Only you can view your CV'
                                    : 'Anyone can view your CV'
                                }
                            </Text>
                        </div>
                    </div>
                    
                    <div className={styles.feature}>
                        <div className={styles.featureIcon}>
                            <LockOutlined />
                        </div>
                        <div className={styles.featureContent}>
                            <Text strong>Data Protection</Text>
                            <Text type="secondary">
                                Your personal information is secure
                            </Text>
                        </div>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button onClick={onClose} className={styles.cancelButton}>
                        Cancel
                    </Button>
                    <Button type="primary" onClick={handleSave} className={styles.saveButton}>
                        Save Changes
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default PrivateCVModal; 