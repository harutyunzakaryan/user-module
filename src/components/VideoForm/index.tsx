import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Space, Typography, theme } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import styles from './VideoForm.module.css';

interface VideoFormProps {
    videoSectionForm: any;
    videoUrl?: string;
    videoText?: string;
    onSave: (values: { video_url: string; upload_video_text: string }) => Promise<void>;
    isCreate?: boolean;
    onCancel?: () => void;
    previewMode?: boolean;
}

const VideoForm: React.FC<VideoFormProps> = ({
    videoSectionForm,
    previewMode = false,
    videoUrl,
    videoText,
    onSave,
    isCreate = false,
    onCancel,
}) => {
    const { t } = useTranslation();
    const { token } = theme.useToken();
    const [isEditing, setIsEditing] = useState(isCreate || (!videoUrl && !videoText));

    useEffect(() => {
        if (previewMode) {
            setIsEditing(false);
        }
    }, []);

    const handleEdit = () => {
        setIsEditing(true);
        videoSectionForm.setFieldsValue({
            video_url: videoUrl || '',
            upload_video_text: videoText || '',
        });
    };

    const handleSave = async () => {
        const values = await videoSectionForm.validateFields();
        await onSave({
            video_url: values.video_url,
            upload_video_text: values.upload_video_text,
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setIsEditing(false);
        if (onCancel) onCancel();
    };

    if (!isEditing) {
        return (
            <div className={styles.container}>
                {!previewMode && (
                    <EditOutlined
                        className={styles.editIcon}
                        style={{ background: token.colorBgBase }}
                        onClick={handleEdit}
                    />
                )}

                <Typography.Text className={styles.text}>{videoText}</Typography.Text>
                {videoUrl ? (
                    <div className={styles.videoWrapper}>
                        {videoUrl.includes('youtu') ? (
                            <iframe
                                className={styles.fullWidthVideo}
                                style={{ height: 400 }}
                                src={videoUrl
                                    .replace('youtu.be/', 'www.youtube.com/embed/')
                                    .replace('watch?v=', 'embed/')}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                title="YouTube video"
                            />
                        ) : videoUrl.includes('vimeo.com') ? (
                            <iframe
                                className={styles.fullWidthVideo}
                                style={{ height: 480 }}
                                src={`https://player.vimeo.com/video/${videoUrl.split('/').pop()}`}
                                frameBorder="0"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                                title="Vimeo video"
                            />
                        ) : (
                            <video className={styles.fullWidthVideo} controls src={videoUrl} />
                        )}
                    </div>
                ) : (
                    <Typography.Text type="secondary">{t('noVideoProvided')}</Typography.Text>
                )}
            </div>
        );
    }

    return (
        <Form form={videoSectionForm} layout="vertical">
            <Form.Item
                name="video_url"
                label={t('videoTitle')}
                rules={[
                    { required: true, message: t('required') },
                    { type: 'url', message: t('validUrl') },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                name="upload_video_text"
                label={t('videoText')}
                rules={[{ required: true, message: t('required') }]}
            >
                <Input />
            </Form.Item>
            <Form.Item>
                <Space className={styles.buttons}>
                    <Button type="default" onClick={handleCancel}>
                        {t('cancel')}
                    </Button>
                    <Button type="primary" htmlType="button" onClick={handleSave}>
                        {t('save')}
                    </Button>
                </Space>
            </Form.Item>
        </Form>
    );
};

export default VideoForm;
