import React, { useState } from 'react';
import { Button, Typography, Space, Form, Input, Popconfirm } from '@hkarapetyan/react-component';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import styles from './ReferenceForm.module.css';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientApi } from '../../api/clientApi';
import { Images } from '../../assets/images';
import { message } from '../Message';
const { Text } = Typography;

interface ReferenceExperienceItem {
    id: number;
    first_name: string;
    last_name: string;
    company: string;
    position: string;
    email: string;
    phone: string;
    referenceData?: {
        first_name: string;
        last_name: string;
        company: string;
        position: string;
    };
}

interface ReferenceExperienceProps {
    referenceExperience: ReferenceExperienceItem[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
    onDelete?: (id: number) => void;
}

const ReferenceExperience: React.FC<ReferenceExperienceProps> = ({
    referenceExperience,
    onEdit,
    onAdd,
    onDelete,
}) => {
    const { t } = useTranslation();
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [form] = Form.useForm();
    const { isDark } = useThemeMode();
    const { createReference, updateReference, deleteReference } = useClientApi();

    const handleEdit = (index: number) => {
        const exp = referenceExperience[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            first_name: exp.referenceData?.first_name ?? exp.first_name,
            last_name: exp.referenceData?.last_name ?? exp.last_name,
            company: exp.referenceData?.company ?? exp.company,
            position: exp.referenceData?.position ?? exp.position,
            email: exp.email,
            phone: exp.phone,
        });
    };

    const handleSubmit = async (values: any) => {
        const formattedExp = {
            first_name: values.first_name,
            last_name: values.last_name,
            company: values.company,
            position: values.position,
            email: values.email,
            phone: values.phone,
        };
        if (editingIndex !== null && onEdit) {
            try {
                const id = referenceExperience[editingIndex]?.id;
                if (id) {
                    await updateReference({ ...formattedExp, id });
                }
                onEdit(editingIndex);
            } catch (e) {
                console.log('Failed to update reference experience', e);
            }
        } else {
            try {
                await createReference(formattedExp);
                if (onAdd) onAdd();
            } catch (e) {
                console.log('Failed to create reference experience', e);
            }
        }
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
    };

    const handleDelete = (index: number) => {
        const id = referenceExperience[index]?.id;
        if (id && onDelete) {
            onDelete(id);
        }
    };

    const renderForm = () => (
        <>
            <Text className="d-flex mb-18">{t('referenceTitle')}</Text>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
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
                    name="company"
                    label={t('companyName')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="position"
                    label={t('position')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="email"
                    label={t('email')}
                    rules={[
                        { required: true, message: t('required') },
                        { type: 'email', message: t('validEmail') },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="phone"
                    label={t('phoneNumber')}
                    rules={[
                        { required: true, message: t('required') },
                        { pattern: /^[0-9]+$/, message: t('validPhone') },
                    ]}
                >
                    <Input />
                </Form.Item>
                <Form.Item>
                    <Space className={styles.buttons}>
                        <Button
                            type="default"
                            onClick={() => {
                                setEditingIndex(null);
                                setIsCreating(false);
                                form.resetFields();
                            }}
                        >
                            {t('cancel')}
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {editingIndex !== null ? t('save') : t('add')}
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </>
    );

    if (editingIndex !== null || isCreating) {
        return renderForm();
    }

    return (
        <div className={styles.container}>
            {referenceExperience.map((exp, index) => (
                <div key={index} className={styles.experienceItem}>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div>
                                <div className="mb-8 d-flex">
                                    <b className="mr-8">{t('firstName')}: </b>{' '}
                                    {exp.referenceData?.first_name ?? exp.first_name}
                                </div>
                                <div className="mb-8 d-flex">
                                    <b className="mr-8">{t('lastName')}: </b>{' '}
                                    {exp.referenceData?.last_name ?? exp.last_name}
                                </div>
                                <div className="mb-8 d-flex">
                                    <b className="mr-8">{t('companyName')}: </b>{' '}
                                    {exp.referenceData?.company ?? exp.company}
                                </div>
                                <div className="mb-8 d-flex">
                                    <b className="mr-8">{t('position')}: </b>{' '}
                                    {exp.referenceData?.position ?? exp.position}
                                </div>
                                <div className="mb-8 d-flex">
                                    <img
                                        className="mr-8"
                                        style={{ width: 16 }}
                                        src={
                                            isDark()
                                                ? Images.smallMailOutlinedDark
                                                : Images.smallMailOutlined
                                        }
                                        alt="Email"
                                    />{' '}
                                    {exp.email}
                                </div>
                                <div className="mb-8 d-flex">
                                    <img
                                        className="mr-8"
                                        style={{ width: 16 }}
                                        src={
                                            isDark()
                                                ? Images.smallPhoneOutlinedDark
                                                : Images.smallPhoneOutlined
                                        }
                                        alt="Phone"
                                    />{' '}
                                    {exp.phone}
                                </div>
                            </div>
                            <Space>
                                <Popconfirm
                                    title={
                                        <span
                                            dangerouslySetInnerHTML={{ __html: t('confirmDelete') }}
                                        />
                                    }
                                    onConfirm={() => handleDelete(index)}
                                    okText={t('yes')}
                                    cancelText={t('no')}
                                >
                                    <Button
                                        type="text"
                                        icon={<DeleteOutlined />}
                                        style={{ marginLeft: 8 }}
                                    />
                                </Popconfirm>
                                <Button
                                    type="text"
                                    icon={<EditOutlined />}
                                    onClick={() => handleEdit(index)}
                                />
                            </Space>
                        </div>
                    </div>
                </div>
            ))}
            <Button
                type="dashed"
                block
                onClick={() => {
                    if (referenceExperience.length >= 3) {
                        message.error(t('referenceCreateError'));
                        return;
                    }
                    setIsCreating(true);
                }}
                className={styles.addButton}
            >
                + {t('add')}
            </Button>
        </div>
    );
};

export default ReferenceExperience;
