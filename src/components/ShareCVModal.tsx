import React, { useState } from 'react';
import { Modal, Typography, Input, Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import styles from './ShareCVModal.module.css';
import { useTranslation } from 'react-i18next';
import { Images } from '../assets/images';
import { useLocalizedUrl } from '../hooks/useLocalizedUrl';

interface ShareCVModalProps {
    open: boolean;
    onClose: () => void;
}

const ShareCVModal: React.FC<ShareCVModalProps> = ({ open, onClose }) => {
    const { Text } = Typography;
    const [copied, setCopied] = useState(false);
    const { getInternalUrl } = useLocalizedUrl();
    const cvLink = `${import.meta.env.VITE_BASE_URL}${getInternalUrl('preview')}`;
    const { t } = useTranslation();

    const handleCopy = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(cvLink);
        } else {
            const textArea = document.createElement('textarea');
            textArea.value = cvLink;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
            } catch (err) {
                console.error('Fallback: Oops, unable to copy', err);
            }
            document.body.removeChild(textArea);
        }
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
            title={
                <div>
                    <span>{t('shareCvTitle')}</span>
                </div>
            }
        >
            <div className={styles.content}>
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
                        onClick={() => handleSocialShare('instagram')}
                    >
                        <img src={Images.instagramIcon} alt="Instagram" />
                    </Button>
                    <Button
                        className={styles.socialButton}
                        onClick={() => handleSocialShare('twitter')}
                    >
                        <img src={Images.twiterIcon} alt="Twitter" />
                    </Button>
                </div>

                <Text>{t('shareCvDesc')}</Text>

                <div className={styles.linkContainer}>
                    <Input value={cvLink} readOnly />
                    <Button type="primary" onClick={handleCopy} className={styles.copyButton}>
                        {copied ? t('copied') : t('copy')}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ShareCVModal;
