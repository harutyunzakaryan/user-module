import React, { useState, useRef, useEffect } from 'react';
import { Modal, Button, Slider, Space, Typography } from '@hkarapetyan/react-component';
import { RotateLeftOutlined, RotateRightOutlined } from '@ant-design/icons';
import { useClientApi } from '../../api/clientApi';
import styles from './AvatarEditModal.module.css';
import { useTranslation } from 'react-i18next';

interface AvatarEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (imageData: any) => void;
    imageUrl: string;
    onImageChange?: (file: File, formData: FormData) => void;
}

const AvatarEditModal: React.FC<AvatarEditModalProps> = ({ isOpen, onClose, onSave, imageUrl, onImageChange }) => {
    const [rotation, setRotation] = useState(0);
    const [zoom, setZoom] = useState(1);
    const [selectedImage, setSelectedImage] = useState<string>('');
    const [currentFormData, setCurrentFormData] = useState<FormData | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const clientApi = useClientApi();
    const { t } = useTranslation();
    // Update selectedImage when modal opens or imageUrl changes
    useEffect(() => {
        if (isOpen && imageUrl) {
            setSelectedImage(imageUrl);
        }
    }, [isOpen, imageUrl]);

    const handleRotateLeft = () => {
        setRotation((prev) => prev - 90);
    };

    const handleRotateRight = () => {
        setRotation((prev) => prev + 90);
    };

    const handleZoomChange = (value: number) => {
        setZoom(value);
    };

    const handleNext = async () => {
        try {
            if (currentFormData) {
                // Custom function to handle FormData upload
                const baseUrl = `${(import.meta as any).env.VITE_API_BASE_URL}en/v4`;
                const url = `${baseUrl}/profile-image`;
                
                const response = await fetch(url, {
                    method: 'POST',
                    body: currentFormData,
                    credentials: 'include',
                    headers: {
                        'xapiversion': '5',
                    },
                });

                if (!response.ok) {
                    const error = await response.text();
                    throw new Error(error || `HTTP ${response.status}`);
                }
            }
            onSave({ rotation, zoom });
        } catch (error) {
            console.error('Error uploading profile image:', error);
        }
    };

    const handleRemove = () => {
        // Handle image removal
        onClose();
    };

    const handleChangeImage = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setSelectedImage(imageUrl);
            
            // Create form data with the required structure
            const formData = new FormData();
            formData.append('new_image', file);
            formData.append('default_image', file); // Using same file for both
            formData.append('image_name', file.name);
            formData.append('company_id', '0');
            
            setCurrentFormData(formData);
            
            if (onImageChange) {
                onImageChange(file, formData);
            }
        }
    };

    return (
        <Modal
            open={isOpen}
            onCancel={onClose}
            footer={null}
            width={400}
            className={styles.modal}
        >
            <div className={styles.content}>
                <div className={styles.controls}>
                    <div className={styles.rotateButton} onClick={handleRotateLeft}>
                        <RotateLeftOutlined />
                        <Typography.Text>{t('rotateLeft')}</Typography.Text>
                    </div>
                    <div className={styles.imageContainer}>
                        <img
                            src={selectedImage}
                            alt="Avatar preview"
                            style={{
                                transform: `rotate(${rotation}deg) scale(${zoom})`,
                            }}
                        />
                    </div>
                    <div className={styles.rotateButton} onClick={handleRotateRight}>
                        <RotateRightOutlined />
                        <Typography.Text>{t('rotateRight')}</Typography.Text>
                    </div>
                </div>

                <div className={styles.zoomControl}>
                    <Slider
                        min={0.5}
                        max={2}
                        step={0.1}
                        value={zoom}
                        onChange={handleZoomChange}
                        tooltip={{ formatter: null }}
                    />
                </div>

                <div className={styles.buttons}>
                    <Space>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                        />
                        <Button onClick={handleChangeImage}> {t('change')}</Button>
                        <Button danger onClick={handleRemove}>
                            {t('remove')}
                        </Button>
                        <Button type="primary" onClick={handleNext}>
                            {t('save')}
                        </Button>
                    </Space>
                </div>
            </div>
        </Modal>
    );
};

export default AvatarEditModal;
