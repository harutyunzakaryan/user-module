import React, { useState } from 'react';
import { Modal, Typography, Input, Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './ShareCVModal.module.css';
import { useTranslation } from 'react-i18next';
import { Images } from '../assets/images';

interface ShareCVModalProps {
    open: boolean;
    onClose: () => void;
}

const ShareCVModal: React.FC<ShareCVModalProps> = ({ open, onClose }) => {
    const { Text } = Typography;
    const [copied, setCopied] = useState(false);
    const cvLink = 'https://staff.am/cv/john-doe-12345';
    const { t } = useTranslation();
    
    const handleCopy = () => {
        navigator.clipboard.writeText(cvLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSocialShare = (platform: string) => {
        let shareUrl = '';
        const encodedUrl = encodeURIComponent(cvLink);
        const encodedText = encodeURIComponent('Check out my CV on Staff.am');
        
        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`;
                break;
            case 'telegram':
                shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
                break;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closeIcon={<CloseOutlined />}
            width={500}
            className={styles.modal}
            title="Share your CV"
        >
            <div className={styles.content}>
                <Text className={styles.description}>
                    Share your CV with potential employers and colleagues
                </Text>

                <div className={styles.socialIcons}>
                    <Button 
                        className={styles.socialButton}
                        onClick={() => handleSocialShare('facebook')}
                    >
                        <img src={Images.facebookIcon} alt="Facebook" />
                    </Button>
                    <Button 
                        className={styles.socialButton}
                        onClick={() => handleSocialShare('linkedin')}
                    >
                        <img src={Images.linkedinIcon} alt="LinkedIn" />
                    </Button>
                    <Button 
                        className={styles.socialButton}
                        onClick={() => handleSocialShare('twitter')}
                    >
                        <img src={Images.twiterIcon} alt="Twitter" />
                    </Button>
                    <Button 
                        className={styles.socialButton}
                        onClick={() => handleSocialShare('telegram')}
                    >
                        <img src={Images.telegram} alt="Telegram" />
                    </Button>
                </div>

                <Text className={styles.subtitle}>Or copy the link</Text>

                <div className={styles.linkContainer}>
                    <Input value={cvLink} readOnly />
                    <Button type="primary" onClick={handleCopy} className={styles.copyButton}>
                        {copied ? 'Copied!' : 'Copy'}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ShareCVModal; 