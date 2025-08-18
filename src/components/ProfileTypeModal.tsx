import React from 'react';
import { Modal, Typography, Button } from 'antd';
import styles from './ProfileTypeModal.module.css';
import { Images } from '../assets/images';
import { useTranslation } from 'react-i18next';

const options = [
    {
        key: 'en',
        label: 'English',
        flag: Images.flagEN,
        completeness: 90,
    },
    {
        key: 'am',
        label: 'Armenian',
        flag: Images.flagAM,
        completeness: 100,
    },
    {
        key: 'ru',
        label: 'Russian',
        flag: Images.flagRU,
        completeness: 20,
    },
];

const ProfileTypeModal = ({ open, onClose, onSelect, selectedKey }) => {
    const selected = options.find((o) => o.key === selectedKey);
    const { t } = useTranslation();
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
                        onClick={() => onSelect(item.key)}
                    >
                        <img src={item.flag} alt={item.label} className={styles.flag} />
                        <div className={styles.lang}>{item.label}</div>
                        <div className={styles.completeness}>
                            {t('cvCompleteness')}: {item.completeness}%
                        </div>
                    </div>
                ))}
            </div>
            {selected && <div className={styles.warning}>{t('profileUpdateRequiredNotice')}</div>}
            {selected && (
                <Button type="primary" block className={styles.selectBtn} onClick={onClose}>
                    {t('select')}
                </Button>
            )}
        </Modal>
    );
};

export default ProfileTypeModal;
