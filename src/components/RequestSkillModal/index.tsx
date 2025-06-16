import React from 'react';
import { Modal, Form, Input } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import styles from './RequestSkillModal.module.css';

interface RequestSkillModalProps {
  open: boolean;
  onCancel: () => void;
  onSave: (values: { english: string; armenian: string; russian: string }) => void;
}

const RequestSkillModal: React.FC<RequestSkillModalProps> = ({ open, onCancel, onSave }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then(values => {
      onSave(values);
      form.resetFields();
    });
  };

  return (
    <Modal
      title="Request a new skill"
      open={open}
      onCancel={onCancel}
      okText="Save"
      cancelText="Cancel"
      onOk={handleSubmit}
      okButtonProps={{ className: styles.saveButton }}
    >
      <div className={styles.description}>
        Please add a new skill, if you cannot find it in our database. All entries will be manually reviewed by our team, and can be either edited or replaced with an existing entry from our database.
      </div>
      
      <Form form={form} layout="vertical">
        <Form.Item 
          name="english" 
          label="Skill name in English"
          rules={[{ required: true, message: t('required') }]}
        >
          <Input placeholder="Input" />
        </Form.Item>

        <Form.Item 
          name="armenian" 
          label="Skill name in Armenian"
          rules={[{ required: true, message: t('required') }]}
        >
          <Input placeholder="Input" />
        </Form.Item>

        <Form.Item 
          name="russian" 
          label="Skill name in Russian"
          rules={[{ required: true, message: t('required') }]}
        >
          <Input placeholder="Input" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RequestSkillModal; 