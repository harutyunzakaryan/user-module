import React, { useState, useRef, useEffect } from 'react';
import { Modal, Button, Slider, Space, Typography } from '@hkarapetyan/react-component';
import { RotateLeftOutlined, RotateRightOutlined } from '@ant-design/icons';
import { useClientApi } from '../../api/clientApi';
import styles from './AvatarEditModal.module.css';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../../store/hooks';
import { loadUser } from '../../store/slices/authSlice';
import { message } from '../Message';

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
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (isOpen && imageUrl) {
            setSelectedImage(imageUrl);
            setRotation(0);
            setZoom(1);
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
                // Apply transformations to the image before uploading
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const img = new Image();
                
                img.onload = async () => {
                    // Calculate dimensions for the transformed image
                    const rotatedWidth = Math.abs(img.width * Math.cos((rotation * Math.PI) / 180)) + 
                                       Math.abs(img.height * Math.sin((rotation * Math.PI) / 180));
                    const rotatedHeight = Math.abs(img.width * Math.sin((rotation * Math.PI) / 180)) + 
                                         Math.abs(img.height * Math.cos((rotation * Math.PI) / 180));
                    
                    // Set canvas size to accommodate rotation and zoom
                    canvas.width = rotatedWidth * zoom;
                    canvas.height = rotatedHeight * zoom;
                    
                    if (ctx) {
                        // Clear canvas
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                        
                        // Move to center of canvas
                        ctx.translate(canvas.width / 2, canvas.height / 2);
                        
                        // Apply rotation
                        ctx.rotate((rotation * Math.PI) / 180);
                        
                        // Apply zoom
                        ctx.scale(zoom, zoom);
                        
                        // Draw image centered
                        ctx.drawImage(img, -img.width / 2, -img.height / 2);
                        
                        // Convert canvas to blob
                        canvas.toBlob(async (blob) => {
                            if (blob) {
                                const transformedFile = new File([blob], 'profile-image.jpg', { type: 'image/jpeg' });
                                
                                // Create new FormData with transformed image
                                const formData = new FormData();
                                formData.append('avatar', transformedFile);
                                formData.append('original_image', transformedFile);
                                formData.append('image_name', transformedFile.name);
                                formData.append('company_id', '0');
                                
                                const baseUrl = `${(import.meta as any).env.VITE_API_BASE_URL}en/v4`;
                                const url = `${baseUrl}/profile-image`;
                                
                                const response = await fetch(url, {
                                    method: 'POST',
                                    body: formData,
                                    credentials: 'include',
                                    headers: {
                                        'xapiversion': '5',
                                    },
                                });

                                if (!response.ok) {
                                    const error = await response.text();
                                    throw new Error(error || `HTTP ${response.status}`);
                                }
                                
                                // Fetch updated user data after successful upload
                                dispatch(loadUser());
                                onSave({ rotation, zoom });
                            }
                        }, 'image/jpeg', 0.9);
                    }
                };
                
                // Get the original file from FormData
                const originalFile = currentFormData.get('avatar') as File;
                img.src = URL.createObjectURL(originalFile);
            } else {
                onSave({ rotation, zoom });
            }
        } catch (error) {
            message.error(t('error'));
        }
    };

    const handleRemove = async () => {
        try {
            await clientApi.deleteProfileImage();
            dispatch(loadUser());
            onSave('');
            setSelectedImage('');
            setCurrentFormData(null);
            onClose();
        } catch (error) {
            message.error(t('error'));
        }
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
            formData.append('avatar', file);
            formData.append('original_image', file);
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
