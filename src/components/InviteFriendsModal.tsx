import React, { useState } from 'react';
import { Modal, Typography, Input, Button } from 'antd';
import { CloseOutlined, FacebookFilled, LinkedinFilled, InstagramFilled } from '@ant-design/icons';
import styles from './InviteFriendsModal.module.css';
import { useTranslation } from 'react-i18next';
import { Images } from '../assets/images';

interface InviteFriendsModalProps {
    open: boolean;
    onClose: () => void;
}

const InviteFriendsModal: React.FC<InviteFriendsModalProps> = ({ open, onClose }) => {
    const { Text } = Typography;
    const [copied, setCopied] = useState(false);
    const inviteLink = 'https://staff.am/invite/friend/10a28cff292a895423#register';
    const { t } = useTranslation();
    const handleCopy = () => {
        navigator.clipboard.writeText(inviteLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            closeIcon={<CloseOutlined />}
            width={500}
            className={styles.modal}
            title="Invite friends to register on staff.am"
        >
            <div className={styles.content}>
                <Text>{t('inviteFriendsSubtitle')}</Text>
                
                <div className={styles.socialIcons}>
                    <Button className={styles.socialButton}>
                        <img src={Images.facebookIcon} alt="Facebook" />
                    </Button>
                    <Button className={styles.socialButton}>
                        <img src={Images.linkedinIcon} alt="Linkedin" />
                    </Button>
                    <Button className={styles.socialButton}>
                        <img src={Images.instagramIcon} alt="Instagram" />
                    </Button>
                    <Button className={styles.socialButton}>
                        <img src={Images.twiterIcon} alt="Twitter" />
                    </Button>
                
                </div>

                <Text className={styles.subtitle}>{t('inviteFriendsOrCopyLink')}</Text>
                
                <div className={styles.linkContainer}>
                    <Input 
                        value={inviteLink}
                        readOnly
                    />
                    <Button 
                        type="primary"
                        onClick={handleCopy}
                        className={styles.copyButton}
                    >
                        {copied ? t('copied') : t('copy')}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default InviteFriendsModal; 