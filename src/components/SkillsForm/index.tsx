import React, { useState } from 'react';
import { Form, Select, Button, Row, Col, Progress, Typography, Space } from '@hkarapetyan/react-component';
import { DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import RequestSkillModal from '../RequestSkillModal';
import styles from './SkillsForm.module.css';

interface Option {
    value: string;
    label: string;
}

interface Skill {
    id: number;
    name: string;
    proficiency: number;
}

interface SkillsFormProps {
    onSave: (skills: Skill[]) => void;
    onCancel: () => void;
    options?: Option[];
    proficiencyLevels?: string[];
    placeholder?: string;
    form?: any;
}

const defaultOptions = [
    { value: 'react', label: 'React' },
    { value: 'angular', label: 'Angular' },
    { value: 'vue', label: 'Vue' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'python', label: 'Python' },
];

const defaultProficiencyLevels = ['Beginner', 'Mid', 'Good', 'Excellent'];

const SkillsForm: React.FC<SkillsFormProps> = ({
    onSave,
    onCancel,
    options = defaultOptions,
    proficiencyLevels = defaultProficiencyLevels,
    placeholder = 'Choose your skill...',
    form,
}) => {
    const [skills, setSkills] = useState<Skill[]>([]);
    const { Text } = Typography;
    const { t } = useTranslation();
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

    const handleAddSkill = () => {
        if (skills.length < 10) {
            setSkills([...skills, { id: Date.now(), name: '', proficiency: 2 }]);
        }
    };

    const handleRemoveSkill = (id: number) => {
        setSkills(skills.filter((skill) => skill.id !== id));
    };

    const handleSkillChange = (id: number, field: keyof Skill, value: any) => {
        setSkills(skills.map((skill) => (skill.id === id ? { ...skill, [field]: value } : skill)));
    };

    const handleRequestSkill = (values: { english: string; armenian: string; russian: string }) => {
        console.log('Requested new skill:', values);
        setIsRequestModalOpen(false);
    };

    const handleSubmit = () => {
        onSave(skills);
    };

    const getProgressColor = () => {
        return '#52c41a';
    };

    return (
        <div className={styles.skillsForm}>
            <Text className={styles.headerText}>
                You can add up to 10 skills and provide level of proficiency for each one. If you
                can't find required skill, you can Request below. Please note that total number of
                skills, including requested, cannot exceed 10.
            </Text>

            <>
                {skills.map((skill, index) => (
                    <Row key={skill.id} gutter={16} align="middle" className={styles.skillRow}>
                        <Col flex="360px">
                            <Form.Item rules={[{ required: true, message: t('required') }]}>
                                <Select
                                    value={skill.name}
                                    onChange={(value) => handleSkillChange(skill.id, 'name', value)}
                                    placeholder={placeholder}
                                >
                                    {options.map((option) => (
                                        <Select.Option key={option.value} value={option.value}>
                                            {option.label}
                                        </Select.Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col flex="1">
                            <div className={styles.proficiencyWrapper}>
                                <div
                                    onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const x = e.clientX - rect.left;
                                        const width = rect.width;
                                        const level = Math.floor(
                                            (x / width) * proficiencyLevels.length,
                                        );
                                        handleSkillChange(
                                            skill.id,
                                            'proficiency',
                                            Math.min(
                                                Math.max(level, 0),
                                                proficiencyLevels.length - 1,
                                            ),
                                        );
                                    }}
                                >
                                    <Progress
                                        percent={
                                            ((skill.proficiency + 1) / proficiencyLevels.length) *
                                            100
                                        }
                                        showInfo={false}
                                        strokeColor={getProgressColor()}
                                        className={styles.progressBar}
                                    />
                                </div>
                                <div className={styles.proficiencyLabels}>
                                    {proficiencyLevels.map((level, i) => (
                                        <Text
                                            key={level}
                                            className={`${styles.proficiencyLabel} ${skill.proficiency === i ? styles.active : ''}`}
                                            onClick={() =>
                                                handleSkillChange(skill.id, 'proficiency', i)
                                            }
                                        >
                                            {level}
                                        </Text>
                                    ))}
                                </div>
                            </div>
                        </Col>
                        <Col>
                            <Button
                                type="text"
                                icon={<DeleteOutlined />}
                                onClick={() => handleRemoveSkill(skill.id)}
                                className={styles.deleteButton}
                            />
                        </Col>
                    </Row>
                ))}

                <div className={styles.footer}>
                    <Button
                        type="default"
                        onClick={handleAddSkill}
                        disabled={skills.length >= 10}
                        icon={<span>+</span>}
                    >
                        Add new skill
                    </Button>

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
                </div>
                <div>
                    <Space className={styles.buttons}>
                        <Button
                            type="default"
                            onClick={() => onCancel()}
                        >
                            {t('cancel')}
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {t('save')}
                        </Button>
                    </Space>
                </div>
            </>

            <RequestSkillModal
                open={isRequestModalOpen}
                onCancel={() => setIsRequestModalOpen(false)}
                onSave={handleRequestSkill}
            />
        </div>
    );
};

export default SkillsForm;
