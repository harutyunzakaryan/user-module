import React, { useState } from 'react';
import {
    Button,
    Typography,
    Space,
    Form,
    Input,
    DatePicker,
    Card,
    Popconfirm,
    Checkbox,
} from '@hkarapetyan/react-component';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import styles from './WorkExperience.module.css';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientApi } from '../../api/clientApi';
const { RangePicker } = DatePicker;
const { Text } = Typography;

interface VolunteerExperienceItem {
    id?: number;
    company_title: string;
    job_title: string;
    location: string;
    start_date: string;
    end_date: string | null;
    responsibilities: string;
    company_image?: string;
    still_working?: 0 | 1;
}

interface VolunteerExperienceProps {
    volunteerExperience: VolunteerExperienceItem[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
    onDelete?: (id: number) => void;
}

const VolunteerExperience: React.FC<VolunteerExperienceProps> = ({
    volunteerExperience,
    onEdit,
    onAdd,
    onDelete,
}) => {
    const { t } = useTranslation();
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [form] = Form.useForm();
    const [description, setDescription] = useState('');
    const { isDark } = useThemeMode();
    const { createVolunteer, updateVolunteer, deleteVolunteer } = useClientApi();
    const [stillWorking, setStillWorking] = useState<0 | 1>(0);

    const calculateDuration = (start_date: string, end_date: string) => {
        const start = new Date(start_date);
        const end = new Date(end_date);
        const months =
            (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
        return `${months} months`;
    };

    const handleEdit = (index: number) => {
        const exp = volunteerExperience[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            company_title: exp.company_title,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), exp.end_date ? dayjs(exp.end_date) : null],
            responsibilities: exp.responsibilities,
            still_working: exp.still_working ? 1 : 0,
        });
        setDescription(exp.responsibilities);
        setStillWorking(exp.still_working ? 1 : 0);
    };

    const handleSubmit = async (values: any) => {
        const formattedExp = {
            company_title: values.company_title,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: stillWorking ? null : values.period[1].format('YYYY-MM-DD'),
            responsibilities: description,
            job_responsibilities: description,
            still_working: stillWorking,
            isVolunteer: 1,
        };
        if (editingIndex !== null && onEdit) {
            try {
                const id = volunteerExperience[editingIndex]?.id;
                if (id) {
                    await updateVolunteer({ ...formattedExp, id });
                }
                onEdit(editingIndex);
            } catch (e) {
                console.log('Failed to update volunteer experience', e);
            }
        } else {
            try {
                await createVolunteer(formattedExp);
                if (onAdd) onAdd();
            } catch (e) {
                console.log('Failed to create volunteer experience', e);
            }
        }
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
        setDescription('');
        setStillWorking(0);
    };

    const handleDelete = (index: number) => {
        const id = volunteerExperience[index]?.id;
        if (id && onDelete) {
            onDelete(id);
        }
    };

    const renderForm = () => (
        <>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                    name="company_title"
                    label={t('companyName')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="job_title"
                    label={t('jobTitle')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="location"
                    label={t('location')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
                <Form.Item
                    name="period"
                    label={t('date')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <RangePicker
                        style={{ width: '100%' }}
                        disabled={[false, !!stillWorking]}
                        placeholder={[t('startDate'), t('endDate')]}
                    />
                </Form.Item>
                <Form.Item name="still_working" valuePropName="checked" className="mb-18">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Checkbox
                            checked={!!stillWorking}
                            onChange={(e) => {
                                setStillWorking(e.target.checked ? 1 : 0);
                                if (e.target.checked) {
                                    const period = form.getFieldValue('period');
                                    form.setFieldsValue({ period: [period?.[0], null] });
                                }
                            }}
                            style={{ marginRight: 8 }}
                        />
                        <span>{t('stillWorking')}</span>
                    </div>
                </Form.Item>
                <Form.Item
                    name="responsibilities"
                    label={t('jobDetails')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <div className={isDark() ? 'ckeditor-dark' : ''}>
                        <CKEditor
                            editor={ClassicEditor as any}
                            data={description}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setDescription(data);
                                form.setFieldsValue({ responsibilities: data });
                            }}
                        />
                    </div>
                </Form.Item>
                <Form.Item>
                    <Space className={styles.buttons}>
                        <Button
                            type="default"
                            onClick={() => {
                                setEditingIndex(null);
                                setIsCreating(false);
                                form.resetFields();
                                setDescription('');
                                setStillWorking(0);
                            }}
                        >
                            {t('cancel')}
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {editingIndex !== null ? t('saveChanges') : t('add')}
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
            {volunteerExperience.map((exp, index) => (
                <div key={index} className={styles.experienceItem}>
                    <div className={styles.imageContainer}>
                        <div className={styles.placeholder}>
                            <img src={exp.company_image} alt="Company" />
                        </div>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div>
                                <Text strong className={styles.jobTitle}>
                                    {exp.job_title}
                                </Text>
                                <Text type="secondary" className={styles.location}>
                                    {exp.company_title}
                                </Text>
                                <Text type="secondary" className={styles.location}>
                                    {exp.location}
                                </Text>
                                <Text type="secondary" className={styles.duration}>
                                    {new Date(exp.start_date).toLocaleDateString('en-US', {
                                        month: 'long',
                                        year: 'numeric',
                                    })}{' '}
                                    -{' '}
                                    {exp.end_date
                                        ? new Date(exp.end_date).toLocaleDateString('en-US', {
                                              month: 'long',
                                              year: 'numeric',
                                          })
                                        : 'Present'}{' '}
                                    ({' '}
                                    {calculateDuration(
                                        exp.start_date,
                                        exp.end_date ? exp.end_date : new Date().toISOString(),
                                    )}{' '}
                                    )
                                </Text>
                                <Text type="secondary" strong className={styles.location}>
                                    {t('jobDetails')} :
                                </Text>
                                <Text type="secondary" className={styles.details}>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: exp.responsibilities || '',
                                        }}
                                    />
                                </Text>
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
                onClick={() => setIsCreating(true)}
                className={styles.addButton}
            >
                + {t('addVolunteerExperience')}
            </Button>
        </div>
    );
};

export default VolunteerExperience;
