import React, { useState, useEffect, useLayoutEffect } from 'react';
import {
    Form,
    Select,
    Button,
    Row,
    Col,
    Progress,
    Typography,
    Space,
    theme,
} from '@hkarapetyan/react-component';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import RequestSkillModal from '../RequestSkillModal';
import styles from './SkillsForm.module.css';
import { useClientApi } from '../../api/clientApi';
import message from '../Message';

interface Option {
    id: number;
    title: { [lang: string]: string };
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
    placeholder?: string;
    form?: any;
    hardSkills?: Option[];
    turnEditin: boolean;
    previewMode?: boolean;
}

const SkillsForm: React.FC<SkillsFormProps> = ({
    onCancel,
    placeholder = 'Choose your skill...',
    turnEditin,
    hardSkills = [],
    previewMode = false,
}) => {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const { Text } = Typography;
    const { t, i18n } = useTranslation();
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const { addBulkSkills, getHardUserSkills } = useClientApi();
    const defaultProficiencyLevels = [t('beginner'), t('mid'), t('good'), t('excellent')];
    const { token } = theme.useToken();

    useEffect(() => {
        fetchSelectedSkills();
    }, []);

    useEffect(() => {
        if (previewMode) {
            setIsEditing(false);
        }
    }, [previewMode]);

    useLayoutEffect(() => {
        if (skills.length === 0) {
            setIsEditing(true);
        }
    }, []);


    useLayoutEffect(() => {
        if (turnEditin) {
            setIsEditing(true);
        } else {
            setIsEditing(false);
        }
    }, [turnEditin]);


    const fetchSelectedSkills = async () => {
        const res = await getHardUserSkills();
        if (Array.isArray(res)) {
            setSkills(
                res.map((s: any) => ({
                    id: Date.now() + Math.random(),
                    name: String(s.skill_id),
                    proficiency: Number(s.knowledge_level_id) - 1,
                })),
            );
        }
    };

    const handleAddSkill = () => {
        if (!isEditing) return;
        if (skills.length < 10) {
            setSkills([...skills, { id: Date.now(), name: '', proficiency: 2 }]);
        }
    };

    const handleRemoveSkill = (id: number) => {
        if (!isEditing) return;
        setSkills(skills.filter((skill) => skill.id !== id));
    };

    const handleSkillChange = (id: number, field: keyof Skill, value: any) => {
        if (!isEditing) return;
        setSkills(skills.map((skill) => (skill.id === id ? { ...skill, [field]: value } : skill)));
    };

    const handleRequestSkill = (values: { english: string; armenian: string; russian: string }) => {
        setIsRequestModalOpen(false);
    };

    const handleSubmit = async () => {
        const payload = skills.map((s) => ({
            skill_id: Number(s.name),
            knowledge_level_id: String(s.proficiency + 1),
        }));
        try {
            await addBulkSkills({ type: 2, data: payload });
            message.success(t('success'));
            setIsEditing(false);
            if (skills.length === 0) {
                onCancel();
            }
            fetchSelectedSkills();
        } catch (error: any) {
            let errorMsg = t('error');
            try {
                const errorString = error.toString().replace('Error: ', '');
                const parsedError = JSON.parse(errorString);
                if (Array.isArray(parsedError) && parsedError[0]?.errors) {
                    const firstErrorField = Object.values(parsedError[0].errors)[0];
                    if (Array.isArray(firstErrorField)) {
                        errorMsg = firstErrorField[0] || errorMsg;
                    }
                } else if (parsedError[0]?.message) {
                    errorMsg = parsedError[0].message;
                }
            } catch {}
            message.error(errorMsg);
        }
    };

    const getProgressColor = () => {
        return '#52c41a';
    };
    const handleEdit = () => {
        setIsEditing(true);
    };
    return (
        <div className={styles.skillsForm}>
            {!isEditing && !previewMode && (
                <EditOutlined
                    className={styles.editIcon}
                    onClick={handleEdit}
                    style={{ background: token.colorBgBase }}
                />
            )}
            {isEditing && <Text className={styles.headerText}>{t('profSkillsTitle')}</Text>}
            <>
                {skills.map((skill, index) => {
                    const option = (hardSkills || []).find((o) => String(o.id) === skill.name);
                    return (
                        <Row key={skill.id} gutter={16} align="middle" className={styles.skillRow}>
                            <Col flex="300px">
                                <Form>
                                    <Form.Item rules={[{ required: true, message: t('required') }]}>
                                        {isEditing ? (
                                            <Select
                                                showSearch
                                                filterOption={(input, option) =>
                                                    (option?.children ?? '')
                                                        .toLowerCase()
                                                        .includes(input.toLowerCase())
                                                }
                                                value={skill.name}
                                                onChange={(value) =>
                                                    handleSkillChange(skill.id, 'name', value)
                                                }
                                                placeholder={placeholder}
                                            >
                                                {(hardSkills || []).map((option) => (
                                                    <Select.Option
                                                        key={option.id}
                                                        value={String(option.id)}
                                                    >
                                                        {option.title?.[i18n.language] ||
                                                            option.title?.en ||
                                                            ''}
                                                    </Select.Option>
                                                ))}
                                            </Select>
                                        ) : (
                                            <span className="d-flex" style={{ textAlign: 'left' }}>
                                                {option
                                                    ? option.title?.[i18n.language] ||
                                                      option.title?.en ||
                                                      ''
                                                    : ''}
                                            </span>
                                        )}
                                    </Form.Item>
                                </Form>
                            </Col>
                            <Col flex="1">
                                <div className={styles.proficiencyWrapper}>
                                    <div
                                        onClick={
                                            isEditing
                                                ? (e: React.MouseEvent<HTMLDivElement>) => {
                                                      const rect =
                                                          e.currentTarget.getBoundingClientRect();
                                                      const x = e.clientX - rect.left;
                                                      const width = rect.width;
                                                      const level = Math.floor(
                                                          (x / width) *
                                                              defaultProficiencyLevels.length,
                                                      );
                                                      handleSkillChange(
                                                          skill.id,
                                                          'proficiency',
                                                          Math.min(
                                                              Math.max(level, 0),
                                                              defaultProficiencyLevels.length - 1,
                                                          ),
                                                      );
                                                  }
                                                : undefined
                                        }
                                        style={{ cursor: isEditing ? 'pointer' : 'not-allowed' }}
                                    >
                                        <Progress
                                            percent={
                                                ((skill.proficiency + 1) /
                                                    defaultProficiencyLevels.length) *
                                                100
                                            }
                                            showInfo={false}
                                            strokeColor={getProgressColor()}
                                            className={styles.progressBar}
                                        />
                                    </div>
                                    <div className={styles.proficiencyLabels}>
                                        {defaultProficiencyLevels.map((level, i) => (
                                            <Text
                                                key={level}
                                                className={`${styles.proficiencyLabel} ${skill.proficiency === i ? styles.active : ''}`}
                                                onClick={
                                                    isEditing
                                                        ? () =>
                                                              handleSkillChange(
                                                                  skill.id,
                                                                  'proficiency',
                                                                  i,
                                                              )
                                                        : undefined
                                                }
                                                style={{
                                                    cursor: isEditing ? 'pointer' : 'not-allowed',
                                                }}
                                            >
                                                {level}
                                            </Text>
                                        ))}
                                    </div>
                                </div>
                            </Col>
                            <Col>
                                {isEditing && (
                                    <Button
                                        type="text"
                                        icon={<DeleteOutlined />}
                                        onClick={() => handleRemoveSkill(skill.id)}
                                        className={styles.deleteButton}
                                    />
                                )}
                            </Col>
                        </Row>
                    );
                })}
                {isEditing && (
                    <div className={styles.footer}>
                        <Button
                            type="default"
                            onClick={handleAddSkill}
                            disabled={skills.length >= 10}
                            icon={<span>+</span>}
                            className="mb-16"
                        >
                            {t('addNewSkill')}
                        </Button>
                        <div className={styles.requestSkill}>
                            {t('requestNewSkillLeft')}{' '}
                            <a
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsRequestModalOpen(true);
                                }}
                            >
                                {t('requestNewSkillRight')}
                            </a>
                        </div>
                    </div>
                )}
                <div>
                    <Space className={styles.buttons}>
                        {isEditing ? (
                            <>
                                <Button
                                    type="default"
                                    onClick={() => {
                                        setIsEditing(false);
                                        fetchSelectedSkills();
                                        if (skills.length === 0) {
                                            onCancel();
                                        }
                                    }}
                                >
                                    {t('cancel')}
                                </Button>
                                <Button type="primary" htmlType="submit" onClick={handleSubmit}>
                                    {t('save')}
                                </Button>
                            </>
                        ) : null}
                    </Space>
                </div>
            </>
            <RequestSkillModal
                open={isRequestModalOpen}
                onCancel={() => setIsRequestModalOpen(false)}
                onSave={handleRequestSkill}
                type="2"
            />
        </div>
    );
};

export default SkillsForm;
