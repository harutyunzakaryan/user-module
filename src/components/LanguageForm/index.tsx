import React, { useState } from 'react';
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

interface Language {
    id: number;
    name: string;
    proficiency: number;
}

interface LanguageFormProps {
    onSave: (languages: Language[]) => void;
    onCancel: () => void;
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

const proficiencyLevels = ['Beginner', 'Advanced', 'Full Proficiency', 'Native'];

const LanguageForm: React.FC<LanguageFormProps> = ({ onSave, onCancel }) => {
    const [languages, setLanguages] = useState<Language[]>([]);
    const { Text } = Typography;
    const { t } = useTranslation();

    const handleAddLanguage = () => {
        if (languages.length < 10) {
            setLanguages([...languages, { id: Date.now(), name: '', proficiency: 1 }]);
        }
    };

    const handleRemoveLanguage = (id: number) => {
        setLanguages(languages.filter((lang) => lang.id !== id));
    };

    const handleLanguageChange = (id: number, field: keyof Language, value: any) => {
        setLanguages(
            languages.map((lang) => (lang.id === id ? { ...lang, [field]: value } : lang)),
        );
    };

    const getProgressColor = () => {
        return '#52c41a';
    };

    return (
        <div className={styles.languageForm}>
            <Text className={styles.headerText}>Choose the level for your languages</Text>

            <>
                {languages.map((lang, index) => (
                    <Row key={lang.id} gutter={16} align="middle" className={styles.languageRow}>
                        <Col flex="360px">
                            <Form.Item rules={[{ required: true, message: t('required') }]}>
                                <Select
                                    value={lang.name}
                                    onChange={(value) =>
                                        handleLanguageChange(lang.id, 'name', value)
                                    }
                                    placeholder="Choose language..."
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
                                    }}
                                >
                                    <Progress
                                        percent={
                                            ((lang.proficiency + 1) / proficiencyLevels.length) *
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
                                            onClick={() =>
                                                handleLanguageChange(lang.id, 'proficiency', i)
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
                        Add new language
                    </Button>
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
        </div>
    );
};

export default LanguageForm;
