import React, { useState } from 'react';
import { Button, Typography, Space, Form, Input, DatePicker, Card } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import styles from './Education.module.css';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useThemeMode } from '../../context/ThemeContext';
const { RangePicker } = DatePicker;
const { Text } = Typography;

export interface EducationItem {
    id: number;
    university_title: string;
    degree: string;
    location: string;
    start_date: string;
    end_date: string;
    still_working: number;
    education_details: string;
}

interface EducationSectionProps {
    education: EducationItem[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
}

const EducationSection: React.FC<EducationSectionProps> = ({ education, onEdit, onAdd }) => {
    const { t } = useTranslation();
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [form] = Form.useForm();
    const [details, setDetails] = useState('');
    const { isDark } = useThemeMode();

    const handleEdit = (index: number) => {
        const edu = education[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            university_title: edu.university_title,
            degree: edu.degree,
            location: edu.location,
            period: [dayjs(edu.start_date), dayjs(edu.end_date)],
            still_working: !!edu.still_working,
            education_details: edu.education_details,
        });
        setDetails(edu.education_details);
    };

    const handleSubmit = (values: any) => {
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
    };

    const renderForm = () => (
        <Card>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item name="university_title" label="University" rules={[{ required: true, message: t('required') }]}> 
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item name="degree" label="Degree"> 
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item name="location" label="Location"> 
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item name="period" label="Date" rules={[{ required: true, message: t('required') }]}> 
                    <RangePicker style={{ width: '100%' }} />
                </Form.Item>
                <Form.Item name="still_working" valuePropName="checked">
                    <input type="checkbox" /> {t('stillStudying') || 'Still studying'}
                </Form.Item>
                <Form.Item name="education_details" label="Details">
                    <div className={isDark() ? 'ckeditor-dark' : ''}>
                        <CKEditor
                            editor={ClassicEditor as any}
                            data={details}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setDetails(data);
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
                            {editingIndex !== null ? 'Save Changes' : 'Add Education'}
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
            {education.map((edu, index) => (
                <div key={edu.id} className={styles.educationItem}>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div>
                                <Text strong className={styles.degree}>{edu.degree}</Text>
                                <Text type="secondary" className={styles.university}>{edu.university_title}</Text>
                                <Text type="secondary" className={styles.duration}>
                                    {new Date(edu.start_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} - {' '}
                                    {edu.still_working ? t('present') : new Date(edu.end_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                </Text>
                            </div>
                            <Button 
                                type="text" 
                                icon={<EditOutlined />} 
                                onClick={() => handleEdit(index)}
                            />
                        </div>
                        <Text className={styles.location}>{edu.location}</Text>
                        <Text className={styles.details}>{edu.education_details}</Text>
                    </div>
                </div>
            ))}
            <Button 
                type="dashed" 
                block 
                onClick={() => setIsCreating(true)}
                className={styles.addButton}
            >
                + Add education
            </Button>
        </div>
    );
};

export default EducationSection; 