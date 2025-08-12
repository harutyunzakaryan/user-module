import React, { useState } from 'react';
import { Button, Form, Input, Space, theme, Typography } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import styles from './AdditionalSection.module.css';
import { useThemeMode } from '../../context/ThemeContext';
import { t } from 'i18next';

interface AdditionalSectionProps {
    additional_info: string | undefined;
    onEdit: () => void;
    onSave?: (additional_info: string) => void;
    onCancel?: () => void;
    previewMode?: boolean;
}

const AdditionalSection: React.FC<AdditionalSectionProps> = ({
    additional_info,
    onEdit,
    onSave,
    onCancel,
    previewMode = false,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(additional_info || '');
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

    if (!additional_info && !isEditing) {
        return (
            <div>
                <Typography.Text
                    className="d-flex"
                    style={{ textAlign: 'left', marginBottom: '14px' }}
                >
                    {t('additionalTitle')}
                </Typography.Text>
                <Form.Item name="additional_info">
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
                <Typography.Text
                    className="d-flex"
                    style={{ textAlign: 'left', marginBottom: '14px' }}
                >
                    {t('additionalTitle')}
                </Typography.Text>
                <Form.Item name="additional_info" rules={[{ required: true, message: 'Required' }]}>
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
                    onClick={handleEdit}
                    style={{ background: token.colorBgBase }}
                />
            )}
            <div className={styles.additionalContainer}>
                <div className={styles.additionalText}>
                    <span dangerouslySetInnerHTML={{ __html: additional_info || '' }} />
                </div>
            </div>
        </>
    );
};

export default AdditionalSection;
