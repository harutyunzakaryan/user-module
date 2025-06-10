import React, { useState } from 'react';
import { Modal, Button, Slider, Space, Typography } from '@hkarapetyan/react-component';
import { RotateLeftOutlined, RotateRightOutlined } from '@ant-design/icons';
import styles from './AvatarEditModal.module.css';

interface AvatarEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (imageData: any) => void;
    imageUrl: string;
}

const AvatarEditModal: React.FC<AvatarEditModalProps> = ({ isOpen, onClose, onSave, imageUrl }) => {
    const [rotation, setRotation] = useState(0);
    const [zoom, setZoom] = useState(1);

    const handleRotateLeft = () => {
        setRotation((prev) => prev - 90);
    };

    const handleRotateRight = () => {
        setRotation((prev) => prev + 90);
    };

    const handleZoomChange = (value: number) => {
        setZoom(value);
    };

    const handleNext = () => {
        onSave({ rotation, zoom });
    };

    const handleRemove = () => {
        // Handle image removal
        onClose();
    };

    return (
        <Modal
            title="Lorem ipsum dolor"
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
                        <Typography.Text>Rotate left</Typography.Text>
                    </div>
                    <div className={styles.imageContainer}>
                        <img
                            src={imageUrl}
                            alt="Avatar preview"
                            style={{
                                transform: `rotate(${rotation}deg) scale(${zoom})`,
                            }}
                        />
                    </div>
                    <div className={styles.rotateButton} onClick={handleRotateRight}>
                        <RotateRightOutlined />
                        <Typography.Text>Rotate right</Typography.Text>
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
                        <Button onClick={onClose}>Cancel</Button>
                        <Button danger onClick={handleRemove}>
                            Remove
                        </Button>
                        <Button type="primary" onClick={handleNext}>
                            Next
                        </Button>
                    </Space>
                </div>
            </div>
        </Modal>
    );
};

export default AvatarEditModal;
