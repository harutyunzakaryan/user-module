import React from 'react';
import { Modal, Typography, Button } from 'antd';
import styles from './ProfileTypeModal.module.css';
import { Images } from '../assets/images';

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
  const selected = options.find(o => o.key === selectedKey);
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
      <div className={styles.title}>Profile Update Required</div>
      <div className={styles.desc}>
        You currently have profiles in three languages. To simplify your experience and maintain a single, consistent profile, please choose which language profile you wish to keep.
      </div>
      <div className={styles.optionsRow}>
        {options.map((item) => (
          <div
            key={item.key}
            className={
              styles.card +
              (selectedKey === item.key ? ' ' + styles.selected : '')
            }
            onClick={() => onSelect(item.key)}
          >
            <img src={item.flag} alt={item.label} className={styles.flag} />
            <div className={styles.lang}>{item.label}</div>
            <div className={styles.completeness}>
              CV completeness: {item.completeness}%
            </div>
          </div>
        ))}
      </div>
      {selected && (
         <div className={styles.warning}>
             Please note: Data from the unselected profiles will be permanently deleted. This action cannot be undone.
         </div>
      )}
      {selected && (
        <Button
          type="primary"
          block
          className={styles.selectBtn}
          onClick={onClose}
        >
          Select
        </Button>
      )}
    </Modal>
  );
};

export default ProfileTypeModal;