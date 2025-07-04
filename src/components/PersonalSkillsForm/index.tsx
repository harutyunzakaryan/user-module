import React, { useContext, useState } from 'react';
import { Form, Select, Button, Space, Typography, theme, Card } from '@hkarapetyan/react-component';
import RequestSkillModal from '../RequestSkillModal';
import { useTranslation } from 'react-i18next';
import styles from './PersonalSkillsForm.module.css';
import { EditOutlined } from '@ant-design/icons';
import { AuthContext } from '../../context/AuthContext';

interface PersonalSkillsFormProps {
    skills: any[];
    personalSkillsForm: any;
    isRequestModalOpen: boolean;
    setIsRequestModalOpen: (open: boolean) => void;
    handleRequestSkill: (values: { english: string; armenian: string; russian: string }) => void;
    handleCancel: (sectionTitle: string) => void;
    onSave?: (skills: number[]) => void;
}

const PersonalSkillsForm: React.FC<PersonalSkillsFormProps> = ({
    skills,
    personalSkillsForm,
    isRequestModalOpen,
    setIsRequestModalOpen,
    handleRequestSkill,
    handleCancel,
    onSave,
}) => {
    const { t, i18n } = useTranslation();
    const authContext = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const { token } = theme.useToken();

    const selectedSkillIds: number[] = authContext?.authData?.user?.personal_skills?.map((s: any) => s.skill_id) || [];

    const selectedSkills = skills.filter((s) => selectedSkillIds.includes(s.id));

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        const values = personalSkillsForm.getFieldValue('personalSkills');
        if (onSave) await onSave(values);
        setIsEditing(false);
    };

    if (!isEditing) {
        return (
            <div className={styles.personalSkillsViewRow}>
                <EditOutlined
                    className={styles.editIcon}
                    onClick={handleEdit}
                    style={{ background: token.colorBgBase }}
                />
                {selectedSkills.length > 0 ? (
                    <>
                        {selectedSkills.map((skill) => (
                            <Card size='small' key={skill.id}>
                                <Typography.Text>
                                         {skill.title?.[i18n.language] || skill.title?.en || ''}
                                </Typography.Text>                            
                            </Card>
                        ))}
                    </>
                ) : (
                    <Typography.Text type="secondary">{t('No personal skills selected')}</Typography.Text>
                )}
            </div>
        );
    }

    return (
        <Form form={personalSkillsForm} layout="vertical">
            <Form.Item
                name="personalSkills"
                label="Please add up to 10 soft skills that best describe you from professional perspective. If you can't find required skill, you can Request below. Please note that total number of skills, including requested, cannot exceed 10."
                rules={[{ required: true, message: t('required') }]}
            >
                <Select
                    mode="multiple"
                    placeholder="Select soft skills"
                    maxTagCount={10}
                    style={{ width: '100%' }}
                    className="mt-16"
                >
                    {skills.map((skill) => (
                        <Select.Option key={skill.id} value={skill.id}>
                            {skill.title?.[i18n.language] || skill.title?.en || ''}
                        </Select.Option>
                    ))}
                </Select>
            </Form.Item>
            <Form.Item>
                <Space className={styles.buttons}>
                    <Button
                        type="default"
                        onClick={() => { setIsEditing(false) }}
                    >
                        {t('cancel')}
                    </Button>
                    <Button type="primary" htmlType="button" onClick={handleSave}>
                        {t('save')}
                    </Button>
                </Space>
            </Form.Item>
            <div className={styles.requestSkill}>
                Can't find what you're looking for?{' '}
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        setIsRequestModalOpen(true);
                    }}
                >
                    Request a new skill
                </a>
            </div>
            <RequestSkillModal
                open={isRequestModalOpen}
                onCancel={() => setIsRequestModalOpen(false)}
                onSave={handleRequestSkill}
            />
        </Form>
    );
};

export default PersonalSkillsForm; 