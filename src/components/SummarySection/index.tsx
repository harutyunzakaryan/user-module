import React, { use, useEffect, useState, useLayoutEffect } from 'react';
import { Button, Form, Input, Space, theme, Typography } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import styles from './SummarySection.module.css';
import { useThemeMode } from '../../context/ThemeContext';
import { t } from 'i18next';

interface SummarySectionProps {
    summary: string | undefined;
    onEdit: () => void;
    onSave?: (summary: string) => void;
    onCancel?: () => void;
    previewMode?: boolean;
}

const SummarySection: React.FC<SummarySectionProps> = ({
    summary,
    onEdit,
    onSave,
    onCancel,
    previewMode = false,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(summary || '');
    const { isDark } = useThemeMode();
    const { token } = theme.useToken();
    const handleEdit = () => {
        setIsEditing(true);
        onEdit();
    };

    const handleSave = () => {
        if (onSave) onSave(value);
        setIsEditing(false);
    };

    useLayoutEffect(() => {
        if (previewMode) {
            setIsEditing(false);
        }
    }, [previewMode]);

    if (!summary && !isEditing) {
        return (
            <div>
                <Typography.Text className="d-flex" style={{ marginBottom: '14px' }}>
                    {t('summaryCkTitle')}
                </Typography.Text>
                <Form.Item name="summary">
                    <div className={isDark() ? 'ckeditor-dark' : ''}>
                        <CKEditor
                            editor={ClassicEditor as any}
                            data={value}
                            config={{
                                toolbar: ['bulletedList', 'numberedList'],
                            }}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setValue(data);
                            }}
                        />
                    </div>
                </Form.Item>
                {onSave && (
                    <Space className={styles.buttons}>
                        <Button onClick={onCancel}>{t('cancel')}</Button>
                        <Button type="primary" onClick={handleSave}>
                            {t('save')}
                        </Button>
                    </Space>
                )}
            </div>
        );
    }

    if (isEditing) {
        return (
            <div>
                <Typography.Text className="d-flex" style={{ marginBottom: '14px' }}>
                    {t('summaryCkTitle')}
                </Typography.Text>
                <Form.Item name="summary" rules={[{ required: true, message: 'Required' }]}>
                    <div className={isDark() ? 'ckeditor-dark' : ''}>
                        <CKEditor
                            editor={ClassicEditor as any}
                            data={value}
                            config={{
                                toolbar: ['bulletedList', 'numberedList'],
                            }}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setValue(data);
                            }}
                        />
                    </div>
                </Form.Item>
                {onSave && (
                    <Space className={styles.buttons}>
                        <Button
                            onClick={() => {
                                setIsEditing(false);
                            }}
                        >
                            {t('cancel')}
                        </Button>
                        <Button type="primary" onClick={handleSave}>
                            {t('save')}
                        </Button>
                    </Space>
                )}
            </div>
        );
    }

    return (
        <>
            {!previewMode && (
                <EditOutlined
                    className={styles.editIcon}
                    style={{ background: token.colorBgBase }}
                    onClick={handleEdit}
                />
            )}
            <div className={styles.summaryContainer}>
                <div className={styles.summaryText}>
                    <span dangerouslySetInnerHTML={{ __html: summary || '' }} />
                </div>
            </div>
        </>
    );
};

export default SummarySection;
