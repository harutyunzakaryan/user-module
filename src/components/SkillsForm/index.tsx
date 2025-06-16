import React, { useState } from 'react';
import { Button, Typography, Space, Form, Input, Select, Card } from '@hkarapetyan/react-component';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import styles from './SkillsForm.module.css';

const { Text } = Typography;

interface Skill {
    name: string;
    level: string;
}

interface SkillsFormProps {
    skills: Skill[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
    onDelete?: (index: number) => void;
}

const SkillsForm: React.FC<SkillsFormProps> = ({ skills, onEdit, onDelete }) => {
    const { t } = useTranslation();
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [form] = Form.useForm();

    const handleEdit = (index: number) => {
        const skill = skills[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            name: skill.name,
            level: skill.level,
        });
    };

    const handleFormSubmit = (values: { name: string; level: string }) => {
        console.log('Form values:', values);
        if (editingIndex !== null && onEdit) {
            onEdit(editingIndex);
        }
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
    };

    const renderForm = () => (
        <Card>
            <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
                <Form.Item
                    name="name"
                    label="Skill name"
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input placeholder="Type..." />
                </Form.Item>
                <Form.Item
                    name="level"
                    label="Skill level"
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Select
                        placeholder="Select level"
                        options={[
                            { value: 'beginner', label: 'Beginner' },
                            { value: 'intermediate', label: 'Intermediate' },
                            { value: 'advanced', label: 'Advanced' },
                            { value: 'expert', label: 'Expert' },
                        ]}
                    />
                </Form.Item>
                <Form.Item>
                    <Space>
                        <Button
                            type="default"
                            onClick={() => {
                                setEditingIndex(null);
                                setIsCreating(false);
                                form.resetFields();
                            }}
                        >
                            Cancel
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {editingIndex !== null ? 'Save Changes' : 'Add Skill'}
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
            {skills.map((skill) => (
                <div key={skill.name} className={styles.skillItem}>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div>
                                <Text strong className={styles.skillName}>
                                    {skill.name}
                                </Text>
                                <Text type="secondary" className={styles.level}>
                                    {skill.level}
                                </Text>
                            </div>
                            <Space>
                                <Button
                                    type="text"
                                    icon={<EditOutlined />}
                                    onClick={() => handleEdit(skills.indexOf(skill))}
                                />
                                {onDelete && (
                                    <Button
                                        type="text"
                                        icon={<DeleteOutlined />}
                                        onClick={() => onDelete(skills.indexOf(skill))}
                                    />
                                )}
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
                + Add skill
            </Button>
            <div className={styles.requestSkill}>
                <Text type="secondary">Don&apos;t see your skill? Request to add it</Text>
                <Button type="link" onClick={() => {}}>
                    Request skill
                </Button>
            </div>
        </div>
    );
};

export default SkillsForm; 