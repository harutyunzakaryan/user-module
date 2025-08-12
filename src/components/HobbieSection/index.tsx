import React, { useLayoutEffect, useState } from 'react';
import { Button, Form, Input, Space, theme, Typography } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import styles from './HobbieSection.module.css';
import { useThemeMode } from '../../context/ThemeContext';
import { t } from 'i18next';

interface HobbieSectionProps {
    hobbies: string | undefined;
    onEdit: () => void;
    onSave?: (hobbies: string) => void;
    onCancel?: () => void;
    previewMode?: boolean;
}

const HobbieSection: React.FC<HobbieSectionProps> = ({
    hobbies,
    onEdit,
    onSave,
    onCancel,
    previewMode = false,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(hobbies || '');
    const { isDark } = useThemeMode();
    const { token } = theme.useToken();

    const handleEdit = () => {
        setIsEditing(true);
        onEdit();
    };

    useLayoutEffect(() => {
        if (previewMode) {
            setIsEditing(false);
        }
    }, [previewMode]);

    const handleSave = () => {
        if (onSave) onSave(value);
        setIsEditing(false);
    };

    if (!hobbies && !isEditing) {
        return (
            <div>
                <Typography.Text
                    className="d-flex"
                    style={{ textAlign: 'left', marginBottom: '14px' }}
                >
                    {t('hobbiesTitle')}
                </Typography.Text>
                <Form.Item name="hobbies">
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
                    className="d-flex mb-18"
                    style={{ textAlign: 'left', marginBottom: '14px' }}
                >
                    {t('hobbiesTitle')}
                </Typography.Text>
                <Form.Item name="hobbies" rules={[{ required: true, message: 'Required' }]}>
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
            <div className={styles.hobbieContainer}>
                <div className={styles.hobbieText}>
                    <span dangerouslySetInnerHTML={{ __html: hobbies || '' }} />
                </div>
            </div>
        </>
    );
};

export default HobbieSection;
