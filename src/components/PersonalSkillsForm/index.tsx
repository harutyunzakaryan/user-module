import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Form, Select, Button, Space, Typography, theme, Card } from '@hkarapetyan/react-component';
import RequestSkillModal from '../RequestSkillModal';
import { useTranslation } from 'react-i18next';
import styles from './PersonalSkillsForm.module.css';
import { EditOutlined } from '@ant-design/icons';
import { useClientApi } from '../../api/clientApi';
import message from '../Message';
import { useAppSelector, useAppDispatch } from '../../store/hooks';

interface PersonalSkillsFormProps {
    skills: any[];
    personalSkillsForm: any;
    isRequestModalOpen: boolean;
    setIsRequestModalOpen: (open: boolean) => void;
    handleRequestSkill: (values: {
        type: string;
        title: { en: string; am: string; ru: string };
    }) => void;
    handleCancel: (sectionTitle: string) => void;
    onSave?: (skills: number[]) => void;
    onCancel: () => void;
    turnEditin: boolean;
    previewMode?: boolean;
}

const PersonalSkillsForm: React.FC<PersonalSkillsFormProps> = ({
    skills,
    personalSkillsForm,
    isRequestModalOpen,
    setIsRequestModalOpen,
    handleRequestSkill,
    handleCancel,
    onSave,
    onCancel,
    turnEditin,
    previewMode = false,
}) => {
    const { t, i18n } = useTranslation();
    const [isEditing, setIsEditing] = useState(false);
    const { token } = theme.useToken();
    const { addBulkSkills, getUserSkills } = useClientApi();
    const [userSkills, setUserSkills] = useState([]);
    const user = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();

    useLayoutEffect(() => {
        if (turnEditin) {
            setIsEditing(true);
        }
    }, [turnEditin]);

    useEffect(() => {
        if (previewMode) {
            setIsEditing(false);
        }
    }, [previewMode]);

    useEffect(() => {
        getUserSkills().then((res: any) => {
            setUserSkills(res || []);
            const skillIds = (res || []).map((s: any) => s.skill_id);
            personalSkillsForm.setFieldsValue({ personalSkills: skillIds });
        });
    }, []);
    const selectedSkillIds: number[] = userSkills.map((s: any) => s.skill_id) || [];
    const selectedSkills = skills.filter((s) => selectedSkillIds.includes(s.id));
    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async () => {
        const values = personalSkillsForm.getFieldValue('personalSkills');
        const payload = values.map((id: number | string) => ({ skill_id: id }));
        try {
            await addBulkSkills({ type: 1, data: payload });
            message.success(t('success'));
            setIsEditing(false);
            getUserSkills().then((res: any) => {
                setUserSkills(res || []);
            });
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

    if (!isEditing) {
        return (
            <div className={styles.personalSkillsViewRow}>
                {!previewMode && (
                    <EditOutlined
                        className={styles.editIcon}
                        onClick={handleEdit}
                        style={{ background: token.colorBgBase }}
                    />
                )}
                {selectedSkills.length > 0 ? (
                    <>
                        {selectedSkills.map((skill) => (
                            <Card size="small" key={skill.id}>
                                <Typography.Text>
                                    {skill.title?.[i18n.language] || skill.title?.en || ''}
                                </Typography.Text>
                            </Card>
                        ))}
                    </>
                ) : (
                    <Typography.Text type="secondary">
                        {t('noPersonalSkillsSelected')}
                    </Typography.Text>
                )}
            </div>
        );
    }

    return (
        <Form form={personalSkillsForm} layout="vertical">
            <Form.Item name="personalSkills" label={t('softSkillsTitle')}>
                <Select
                    showSearch
                    filterOption={(input, option) =>
                        (typeof option?.children === 'string' ? option.children : '')
                            .toLowerCase()
                            .includes(input.toLowerCase())
                    }
                    mode="multiple"
                    placeholder={t('pleaseSelectSkill')}
                    maxTagCount={10}
                    style={{ width: '100%' }}
                    className="mt-16"
                    value={personalSkillsForm.getFieldValue('personalSkills')}
                    onChange={(value) => {
                        if (value.length <= 10) {
                            personalSkillsForm.setFieldsValue({ personalSkills: value });
                        } else {
                            personalSkillsForm.setFieldsValue({
                                personalSkills: value.slice(0, 10),
                            });
                            message.warning(t('maxSkill'));
                        }
                    }}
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
                        onClick={() => {
                            setIsEditing(false);
                            if (userSkills.length === 0) {
                                onCancel();
                            }
                        }}
                    >
                        {t('cancel')}
                    </Button>
                    <Button type="primary" htmlType="button" onClick={handleSave}>
                        {t('save')}
                    </Button>
                </Space>
            </Form.Item>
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
            <RequestSkillModal
                open={isRequestModalOpen}
                onCancel={() => setIsRequestModalOpen(false)}
                onSave={handleRequestSkill}
                type="1"
            />
        </Form>
    );
};

export default PersonalSkillsForm;
