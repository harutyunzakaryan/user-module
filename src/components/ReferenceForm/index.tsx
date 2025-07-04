import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Space, Typography, Card } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { EditOutlined } from '@ant-design/icons';
import { useClientApi } from '../../api/clientApi';
import styles from './ReferenceForm.module.css';
import { useThemeToken } from '../../hooks/useThemeToken';

interface ReferenceData {
    id?: number;
    email: string;
    phone: string;
    first_name: string;
    last_name: string;
    position: string;
    company: string;
}

interface ReferenceFormProps {
    referencesForm: any;
    handleCancel: (sectionTitle: string) => void;
    references: ReferenceData[];
}

const ReferenceForm: React.FC<ReferenceFormProps> = ({
    referencesForm,
    handleCancel,
    references,
}) => {
    const { t } = useTranslation();
    const { updateReference, getReference, createReference } = useClientApi();
    const [editingId, setEditingId] = useState<number | null>(null);
    const [adding, setAdding] = useState(false);
    const [currentReferences, setCurrentReferences] = useState<ReferenceData[]>(references || []);
    const [isEditing, setIsEditing] = useState(false);
    const token = useThemeToken();

    useEffect(() => {
        setCurrentReferences(references || []);
    }, [references]);

    const handleEdit = (id?: number) => {
        if (typeof id !== 'number') return;
        setEditingId(id);
        setAdding(false);
        setIsEditing(true);
        const ref = currentReferences.find((r) => r.id === id);
        if (ref) {
            referencesForm.setFieldsValue({
                first_name: ref.first_name,
                last_name: ref.last_name,
                company_name: ref.company,
                position: ref.position,
                email: ref.email,
                phone: ref.phone,
            });
        }
    };

    const handleAdd = () => {
        setAdding(true);
        setEditingId(null);
        setIsEditing(true);
        referencesForm.resetFields();
    };

    const handleSave = async () => {
        try {
            const values = await referencesForm.validateFields();
            const payload = {
                first_name: values.first_name,
                last_name: values.last_name,
                position: values.position,
                company: values.company_name,
                email: values.email,
                phone: values.phone,
            };
            if (editingId) {
                await updateReference({ ...payload, id: editingId });
            } else if (adding) {
                await createReference(payload);
            }
            const fresh = await getReference();
            setCurrentReferences(Array.isArray(fresh) ? fresh : []);
            setEditingId(null);
            setAdding(false);
            setIsEditing(false);
            referencesForm.resetFields();
        } catch (err) {
            console.log(err);
        }
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditingId(null);
        setAdding(false);
        if (currentReferences.length === 0) {
            handleCancel('References');
        }
        referencesForm.resetFields();
    };

    if (isEditing || currentReferences.length === 0) {
        return (
            <Form form={referencesForm} layout="vertical">
                <Typography.Text className="d-flex mb-18">
                    {t('Add information and contacts about your referrers')}
                </Typography.Text>
                <Form.Item
                    name="first_name"
                    label={t('firstName')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="last_name"
                    label={t('lastName')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="company_name"
                    label={t('companyName')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="position"
                    label={t('position') || 'Position'}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="email"
                    label={t('email')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input type="email" />
                </Form.Item>
                <Form.Item
                    name="phone"
                    label={t('phoneNumber')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item>
                    <Space className={styles.buttons}>
                        <Button type="default" onClick={handleCancelEdit}>
                            {t('cancel')}
                        </Button>
                        <Button type="primary" htmlType="button" onClick={handleSave}>
                            {t('save')}
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        );
    }

    return (
        <>
            {currentReferences
                .filter((ref) => typeof ref.id === 'number')
                .map((ref) => (
                    <div key={ref.id} style={{ textAlign: 'start' }}>
                        <EditOutlined
                            className={styles.editIcon}
                            onClick={() => handleEdit(ref.id)}
                            style={{ background: token.colorBgBase }}
                        />
                        <div className="mb-8">
                            <b>{t('firstName')}:</b> {ref.first_name}
                        </div>
                        <div className="mb-8">
                            <b>{t('lastName')}:</b> {ref.last_name}
                        </div>
                        <div className="mb-8">
                            <b>{t('companyName')}:</b> {ref.company}
                        </div>
                        <div className="mb-8">
                            <b>{t('position') || 'Position'}:</b> {ref.position}
                        </div>
                        <div className="mb-8">
                            <b>{t('email')}:</b> {ref.email}
                        </div>
                        <div className="mb-8">
                            <b>{t('phoneNumber')}:</b> {ref.phone}
                        </div>
                    </div>
                ))}
        </>
    );
};

export default ReferenceForm;
