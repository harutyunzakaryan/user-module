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
import styles from './LanguageForm.module.css';
import { useClientApi } from '../../api/clientApi';
import message from '../Message';

interface Option {
    id: string | number;
    label: string;
}

interface Language {
    id: number;
    language_id: string;
    proficiency: number;
}

interface LanguageFormProps {
    onSave: (languages: Language[]) => void;
    onCancel: () => void;
    languageOptions: Option[];
    turnEditin: boolean;
    previewMode?: boolean;
}

const LanguageForm: React.FC<LanguageFormProps> = ({
    onSave,
    onCancel,
    languageOptions = [],
    turnEditin,
    previewMode = false,
}) => {
    const [languages, setLanguages] = useState<Language[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const { Text } = Typography;
    const { t } = useTranslation();
    const proficiencyLevels = [t('beginner'), t('advanced'), t('fullProficiency'), t('native')];
    const { getUserLanguages, addBulkLang } = useClientApi();
    const { token } = theme.useToken();
    useEffect(() => {
        fetchSelectedLanguages();
    }, []);

    useEffect(() => {
        if (previewMode) {
            setIsEditing(false);
        }
    }, [previewMode]);

    useEffect(() => {
        if (languages.length === 0) {
            setIsEditing(true);
        } else {
            setIsEditing(false);
        }
    }, [languages]);

    useLayoutEffect(() => {
        if (turnEditin) {
            setIsEditing(true);
        } else {
            setIsEditing(false);
        }
    }, [turnEditin]);

    const fetchSelectedLanguages = async () => {
        const res = await getUserLanguages();
        if (Array.isArray(res)) {
            setLanguages(
                res.map((l: any) => ({
                    id: l.id,
                    language_id: String(l.language_id),
                    proficiency: Number(l.proficiency_level) - 1,
                    langInfo: l.langInfo,
                })),
            );
        }
    };

    const handleAddLanguage = () => {
        if (!isEditing) return;
        if (languages.length < 10) {
            setLanguages([
                ...languages,
                {
                    id: Date.now() + Math.random(),
                    language_id: '',
                    proficiency: 0,
                },
            ]);
        }
    };

    const handleRemoveLanguage = (id: number) => {
        if (!isEditing) return;
        setLanguages(languages.filter((lang) => lang.id !== id));
    };

    const handleLanguageChange = (id: number, field: keyof Language, value: any) => {
        if (!isEditing) return;
        setLanguages(
            languages.map((lang) => (lang.id === id ? { ...lang, [field]: value } : lang)),
        );
    };

    const getProgressColor = () => {
        return '#52c41a';
    };

    const handleSave = async () => {
        const payload = languages.map((l) => ({
            language_id: l.language_id,
            proficiency_level: String(l.proficiency + 1),
        }));
        try {
            await addBulkLang(payload);
            setIsEditing(false);
            message.success(t('success'));

            if (languages.length === 0) {
                onCancel();
            }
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

    const handleEdit = () => {
        setIsEditing(true);
    };

    return (
        <div className={styles.languageForm}>
            {!isEditing && !previewMode && (
                <EditOutlined
                    className={styles.editIcon}
                    onClick={handleEdit}
                    style={{ background: token.colorBgBase }}
                />
            )}
            {isEditing && <Text className={styles.headerText}>{t('languageTitle')}</Text>}
            <>
                {languages.map((lang, index) => {
                    const option = (languageOptions || []).find(
                        (o) => String(o.id) === lang.language_id,
                    );
                    const label = option ? option.label : '-';
                    return (
                        <Row
                            key={lang.id}
                            gutter={16}
                            align="middle"
                            className={styles.languageRow}
                        >
                            <Col flex="300px">
                                <Form.Item rules={[{ required: true, message: t('required') }]}>
                                    {isEditing ? (
                                        <Select
                                            showSearch
                                            filterOption={(input, option) =>
                                                (option?.children ?? '')
                                                    .toLowerCase()
                                                    .includes(input.toLowerCase())
                                            }
                                            value={lang.language_id}
                                            onChange={(value) =>
                                                handleLanguageChange(lang.id, 'language_id', value)
                                            }
                                            placeholder={t('pleaseSelectLanguage')}
                                        >
                                            {(languageOptions || []).map((option) => (
                                                <Select.Option
                                                    key={option.id}
                                                    value={String(option.id)}
                                                >
                                                    {option.label}
                                                </Select.Option>
                                            ))}
                                        </Select>
                                    ) : (
                                        <span className="d-flex" style={{ textAlign: 'left' }}>
                                            {label}
                                        </span>
                                    )}
                                </Form.Item>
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
                                                          (x / width) * proficiencyLevels.length,
                                                      );
                                                      handleLanguageChange(
                                                          lang.id,
                                                          'proficiency',
                                                          Math.min(
                                                              Math.max(level, 0),
                                                              proficiencyLevels.length - 1,
                                                          ),
                                                      );
                                                  }
                                                : undefined
                                        }
                                        style={{ cursor: isEditing ? 'pointer' : 'not-allowed' }}
                                    >
                                        <Progress
                                            percent={
                                                ((lang.proficiency + 1) /
                                                    proficiencyLevels.length) *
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
                                                className={`${styles.proficiencyLabel} ${lang.proficiency === i ? styles.active : ''}`}
                                                onClick={
                                                    isEditing
                                                        ? () =>
                                                              handleLanguageChange(
                                                                  lang.id,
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
                                        onClick={() => handleRemoveLanguage(lang.id)}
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
                            onClick={handleAddLanguage}
                            disabled={languages.length >= 10}
                            icon={<span>+</span>}
                        >
                            {t('add')}
                        </Button>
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
                                        fetchSelectedLanguages();
                                        if (languages.length === 0) {
                                            onCancel();
                                        }
                                    }}
                                >
                                    {t('cancel')}
                                </Button>
                                <Button type="primary" onClick={handleSave}>
                                    {t('save')}
                                </Button>
                            </>
                        ) : null}
                    </Space>
                </div>
            </>
        </div>
    );
};

export default LanguageForm;
