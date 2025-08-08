import React, { useContext } from 'react';
import { Modal, Typography, Button, Form, Radio, Tooltip } from 'antd';
import { CloseOutlined, InfoCircleOutlined } from '@ant-design/icons';
import styles from './PrivateCVModal.module.css';
import { useTranslation } from 'react-i18next';
import { useClientApi } from '../api/clientApi';
import { message } from './Message';
import { AuthContext } from '../context/AuthContext';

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
    isPrivate,
}) => {
    const { Text, Title } = Typography;
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const { changeProfilePrivancySettings } = useClientApi();
    const authContext = useContext(AuthContext);
    const refreshUser = authContext?.refreshUser;
    const handleSave = () => {
        form.validateFields().then(async (values) => {
            const isPrivateSelected = values.privacy === 'private';
            try {
                await changeProfilePrivancySettings({ isPrivate: isPrivateSelected ? 1 : 0 });
                message.success(t('success'));
                refreshUser?.();
                onTogglePrivacy(isPrivateSelected);
                onClose();
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : t('error');
                message.error(errorMessage);
            }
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
                <div>
                    <span>{t('privateCVModalTitle')}</span>
                </div>
            }
        >
            <div className={styles.content}>
                <Text className="pt-10">{t('privateCVModalDesc')}</Text>

                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{ privacy: isPrivate ? 'private' : 'public' }}
                >
                    <Form.Item
                        name="privacy"
                        label={
                            <Text strong>
                                <div
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                                >
                                    {t('privateCVModalPrivacy')}
                                    <Tooltip title={t('privateCVModalTooltip')}>
                                        <InfoCircleOutlined />
                                    </Tooltip>
                                </div>
                            </Text>
                        }
                    >
                        <Radio.Group>
                            <Radio value="public">{t('public')}</Radio>
                            <Radio value="private">{t('private')}</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </div>

            <div className={styles.actions}>
                <Button onClick={onClose}>{t('cancel')}</Button>
                <Button type="primary" onClick={handleSave}>
                    {t('save')}
                </Button>
            </div>
        </Modal>
    );
};

export default PrivateCVModal;
