import React, { useState, useEffect } from 'react';
import {
    Form,
    Select,
    Button,
    Row,
    Col,
    Progress,
    Typography,
    Space,
} from '@hkarapetyan/react-component';
import { DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import styles from './LanguageForm.module.css';
import { useClientApi } from '../../api/clientApi';

interface Language {
    id: number;
    name: string;
    proficiency: number;
}

interface LanguageFormProps {
    onSave: (languages: Language[]) => void;
    onCancel: () => void;
    languages: any;
}

const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
    { value: 'german', label: 'German' },
    { value: 'chinese', label: 'Chinese' },
    { value: 'japanese', label: 'Japanese' },
    { value: 'russian', label: 'Russian' },
    { value: 'arabic', label: 'Arabic' },
];

const LanguageForm: React.FC<LanguageFormProps> = ({ onSave, onCancel, languages: propLanguages }) => {
    const [languages, setLanguages] = useState<any[]>(propLanguages || []);
    const { Text } = Typography;
    const { t } = useTranslation();
    const proficiencyLevels = [t('beginner'), t('advanced'), t('fullProficiency'), t('native')];
    const { createUserLanguage } = useClientApi();

    useEffect(() => {
        setLanguages(propLanguages || []);
    }, [propLanguages]);

    const handleAddLanguage = () => {
        if (languages.length < 10) {
            setLanguages([
                ...languages,
                {
                    id: Date.now(),
                    langInfo: { id: '', flag: '', language_title: '' },
                    language_id: '',
                    proficiency_level: 0,
                    proficiency_level_name: proficiencyLevels[0],
                },
            ]);
        }
    };

    const handleRemoveLanguage = (id: number) => {
        setLanguages(languages.filter((lang) => lang.id !== id));
    };

    const handleLanguageChange = (id: number, field: string, value: any) => {
        setLanguages(
            languages.map((lang) => {
                if (lang.id !== id) return lang;
                if (field === 'langInfo') {
                    return {
                        ...lang,
                        langInfo: value,
                        language_id: value?.id || '',
                    };
                }
                if (field === 'proficiency_level') {
                    return {
                        ...lang,
                        proficiency_level: value,
                        proficiency_level_name: proficiencyLevels[value],
                    };
                }
                return { ...lang, [field]: value };
            })
        );
    };

    const getProgressColor = () => {
        return '#52c41a';
    };

    const handleSave = async () => {
        onSave(languages);
    };

    return (
        <div className={styles.languageForm}>
            <Text className={styles.headerText}>{t('languageTitle')}</Text>
            <>
                {languages.map((lang, index) => (
                    <Row key={lang.id} gutter={16} align="middle" className={styles.languageRow}>
                        <Col flex="360px">
                            <Form.Item rules={[{ required: true, message: t('required') }]}> 
                                <Select
                                    value={lang.langInfo?.id}
                                    onChange={(value) => {
                                        const langInfo = languageOptions.find((opt) => opt.value === value);
                                        handleLanguageChange(lang.id, 'langInfo', {
                                            id: value,
                                            flag: value,
                                            language_title: langInfo?.label || '',
                                        });
                                    }}
                                    placeholder={t('pleaseSelectLanguage')}
                                >
                                    {languageOptions.map((option) => (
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
                                        const level = Math.floor((x / width) * proficiencyLevels.length);
                                        handleLanguageChange(
                                            lang.id,
                                            'proficiency_level',
                                            Math.min(Math.max(level, 0), proficiencyLevels.length - 1),
                                        );
                                    }}
                                >
                                    <Progress
                                        percent={((lang.proficiency_level + 1) / proficiencyLevels.length) * 100}
                                        showInfo={false}
                                        strokeColor={getProgressColor()}
                                        className={styles.progressBar}
                                    />
                                </div>
                                <div className={styles.proficiencyLabels}>
                                    {proficiencyLevels.map((level, i) => (
                                        <Text
                                            key={level}
                                            className={`${styles.proficiencyLabel} ${lang.proficiency_level === i ? styles.active : ''}`}
                                            onClick={() => handleLanguageChange(lang.id, 'proficiency_level', i)}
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
                                onClick={() => handleRemoveLanguage(lang.id)}
                                className={styles.deleteButton}
                            />
                        </Col>
                    </Row>
                ))}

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
                <div>
                    <Space className={styles.buttons}>
                        <Button type="default" onClick={() => onCancel()}>
                            {t('cancel')}
                        </Button>
                        <Button type="primary" onClick={handleSave}>
                            {t('save')}
                        </Button>
                    </Space>
                </div>
            </>
        </div>
    );
};

export default LanguageForm;
