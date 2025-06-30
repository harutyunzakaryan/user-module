import React, { useState } from 'react';
import { Button, Typography, Space, Form, Input, DatePicker, Card } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import styles from './WorkExperience.module.css';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useThemeMode } from '../../context/ThemeContext';
const { RangePicker } = DatePicker;
const { Text } = Typography;

interface WorkExperience {
    company_title: string;
    job_title: string;
    location: string;
    start_date: string;
    end_date: string;
    description: string;
    company_image: string;
}

interface WorkExperienceProps {
    workExperience: WorkExperience[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
}

const WorkExperience: React.FC<WorkExperienceProps> = ({ workExperience, onEdit, onAdd }) => {
    const { t } = useTranslation();
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [form] = Form.useForm();
    const [description, setDescription] = useState('');
    const { isDark } = useThemeMode();

    const calculateDuration = (start_date: string, end_date: string) => {
        const start = new Date(start_date);
        const end = new Date(end_date);
        const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
        return `${months} months`;
    };

    const handleEdit = (index: number) => {
        const exp = workExperience[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            company: exp.company,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), dayjs(exp.end_date)],
            description: exp.description
        });
        setDescription(exp.description);
    };

    const handleSubmit = (values: any) => {
        const formattedExp = {
            company: values.company,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1].format('YYYY-MM-DD'),
            description: values.description
        };
        
        if (editingIndex !== null && onEdit) {
            onEdit(editingIndex);
        }
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
    };

    const renderForm = () => (
        <Card>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item name="company" label="Company name" rules={[{ required: true, message: t('required') }]}>
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item name="job_title" label="Job title" rules={[{ required: true, message: t('required') }]}>
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item name="location" label="Location" rules={[{ required: true, message: t('required') }]}>
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item name="period" label="Date" rules={[{ required: true, message: t('required') }]}>
                    <RangePicker style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item name="description" label="Job details">
                    <div className={isDark() ? 'ckeditor-dark' : ''}>
                        <CKEditor
                            editor={ClassicEditor as any}
                            data={description}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setDescription(data);
                            }}
                        />
                    </div>
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button type="default" onClick={() => {
                            setEditingIndex(null);
                            setIsCreating(false);
                            form.resetFields();
                        }}>
                            Cancel
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {editingIndex !== null ? 'Save Changes' : 'Add Experience'}
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </Card>
    );

    if (editingIndex !== null || isCreating) {
        return renderForm();
    }

    return (
        <div className={styles.container}>
            {workExperience.map((exp, index) => (
                <div key={index} className={styles.experienceItem}>
                    <div className={styles.imageContainer}>
                        <div className={styles.placeholder}>
                            <img src={exp.company_image} alt="Company" />
                        </div>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div>
                                <Text strong className={styles.jobTitle}>{exp.job_title}</Text>
                                <Text type="secondary" className={styles.location}>{exp.company_title}</Text>
                                <Text type="secondary" className={styles.duration}>
                                    {new Date(exp.start_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} - {' '}
                                    {new Date(exp.end_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} ({' '}
                                    {calculateDuration(exp.start_date, exp.end_date)} )
                                </Text>
                            </div>
                            <Button 
                                type="text" 
                                icon={<EditOutlined />} 
                                onClick={() => handleEdit(index)}
                            />
                        </div>
                        <Text className={styles.companyName}>{exp.company}</Text>
                        <Text className={styles.description}>{exp.description}</Text>
                    </div>
                </div>
            ))}
            <Button 
                type="dashed" 
                block 
                onClick={() => setIsCreating(true)}
                className={styles.addButton}
            >
                + Add work experience
            </Button>
        </div>
    );
};

export default WorkExperience; 