import React, { useState } from 'react';
import { Modal, Typography, Button, message } from 'antd';
import styles from './ProfileTypeModal.module.css';
import { Images } from '../assets/images';
import { useTranslation } from 'react-i18next';
import { useClientApi } from '../api/clientApi';

const options = [
    {
        key: 'en',
        label: 'English',
        flag: Images.flagEN,
        completeness: 90,
        id:1
    },
    {
        key: 'am',
        label: 'Armenian',
        flag: Images.flagAM,
        completeness: 100,
        id:2
    },
    {
        key: 'ru',
        label: 'Russian',
        flag: Images.flagRU,
        completeness: 20,
        id:3
    },
];

const ProfileTypeModal = ({ open, onClose, onSelect, selectedKey }) => {
    const selected = options.find((o) => o.key === selectedKey);
    const [selectedCvLangId, setSelectedCvLangId] = useState<number | null>(selected?.id || null);
    const { t } = useTranslation();
    const { saveCvLang } = useClientApi();

    const handleSelectClick = async () => {
        if (selectedCvLangId) {
            try {
                await saveCvLang({ cv_lang_id: selectedCvLangId });
                message.success(t('success'));
                onClose();
            } catch (error) {
                console.error('Failed to save CV language:', error);
                message.error(t('error'));
            }
        }
    };
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            width={540}
            className={styles.modal}
            closable={false}
            maskClosable={false}
            title={null}
            centered
        >
            <div className={styles.title}>{t('profileUpdateRequired')}</div>
            <div className={styles.desc}>{t('profileUpdateRequiredDesc')}</div>
            <div className={styles.optionsRow}>
                {options.map((item) => (
                    <div
                        key={item.key}
                        className={
                            styles.card + (selectedKey === item.key ? ' ' + styles.selected : '')
                        }
                        onClick={() => {
                            onSelect(item.key);
                            setSelectedCvLangId(item.id);
                        }}
                    >
                        <img src={item.flag} alt={item.label} className={styles.flag} />
                        <div className={styles.lang}>{item.label}</div>
                        <div className={styles.completeness}>
                            {t('cvCompleteness')}: {item.completeness}%
                        </div>
                    </div>
                ))}
            </div>
            {selected &&
             <div className={styles.warning}>
                <img src={Images.warningOutlined} alt="warningOutlined" />
                <div>
                    <Typography.Text>{t('profileUpdateRequiredNotice')}</Typography.Text>
                </div>
             </div>
             }
            {selected && (
                <Button type="primary" block  className={styles.selectBtn} onClick={handleSelectClick}>
                    {t('select')}
                </Button>
            )}
        </Modal>
    );
};

export default ProfileTypeModal;
