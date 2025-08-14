import React from 'react';
import { Modal, Form, Input } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import styles from './RequestSkillModal.module.css';
import { useClientApi } from '../../api/clientApi';
import { message } from '../../components/Message';

interface RequestSkillModalProps {
    open: boolean;
    onCancel: () => void;
    onSave: (values: { type: string; title: { en: string; am: string; ru: string } }) => void;
    type?: '1' | '2';
}

const RequestSkillModal: React.FC<RequestSkillModalProps> = ({
    open,
    onCancel,
    onSave,
    type = '2',
}) => {
    const { t } = useTranslation();
    const [form] = Form.useForm();
    const { requestNewSkill } = useClientApi();

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const formattedValues = {
                type,
                title: {
                    en: values.english,
                    am: values.armenian,
                    ru: values.russian,
                },
            };
    
            await requestNewSkill({
                type,
                title: {
                    en: values.english,
                    am: values.armenian,
                    ru: values.russian,
                },
            } as any);
            message.success(t('success'));
            onSave(formattedValues);
            form.resetFields();
            onCancel();
        } catch (error: any) {
            let errorMsg = t('error');
            try {
                const errorString = error.toString().replace('Error: ', '');
                const parsedError = JSON.parse(errorString);
                if (Array.isArray(parsedError) && parsedError[0]?.errors) {
                    const firstErrorField = Object.values(parsedError[0].errors)[0];
                    if (Array.isArray(firstErrorField)) {
                        errorMsg = firstErrorField[0] || errorMsg;
                    }
                } else if (parsedError[0]?.message) {
                    errorMsg = parsedError[0].message;
                }
            } catch {}
            message.error(errorMsg);
        }
    };

    return (
        <Modal
            title={t('requestNewSkill')}
            open={open}
            onCancel={onCancel}
            okText={t('save')}
            cancelText={t('cancel')}
            onOk={handleSubmit}
            okButtonProps={{ className: styles.saveButton }}
        >
            <div className={styles.description}>{t('requestNewSkillDesc')}</div>

            <Form form={form} layout="vertical">
                <Form.Item
                    name="english"
                    label={t('skillNameInEnglish')}
                    rules={[{ required: true, message: t('required') }]}  
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    name="armenian"
                    label={t('skillNameInArmenian')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input /> 
                </Form.Item>

                <Form.Item
                    name="russian"
                    label={t('skillNameInRussian')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Input />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default RequestSkillModal; 