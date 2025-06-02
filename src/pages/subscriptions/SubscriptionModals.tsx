import React, { useState } from 'react';
import { Modal, Select, Radio, Form, Button } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';

interface SubscriptionModalProps {
    onCancel: () => void;
    onSubmit: (values: any) => void;
}

const mockData = {
    categories: ['IT', 'Finance', 'Marketing', 'Sales', 'HR'],
    companies: ['Company A', 'Company B', 'Company C', 'Company D3', 'Company D4' ,'Company D5' ,'Company D6'],
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Java'],
};

export const CategoryModal: React.FC<SubscriptionModalProps> = ({ onCancel, onSubmit }) => {
    const { t } = useTranslation();
    const [form] = Form.useForm();

    const handleSubmit = () => {
        form.validateFields().then(onSubmit);
    };

    return (
        <Modal
            title={t('categorySubText')}
            open={true}
            onCancel={onCancel}
            footer={[
                <Button key="cancel" onClick={onCancel}>
                    {t('cancel')}
                </Button>,
                <Button key="submit" type="primary" onClick={handleSubmit}>
                    {t('save')}
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="category"
                    label={t('categories')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Select options={mockData.categories.map(cat => ({ label: cat, value: cat }))} />
                </Form.Item>
                
                <Form.Item
                    name="companies"
                    label={t('companies')}
                >
                    <Select
                        mode="multiple"
                        options={mockData.companies.map(comp => ({ label: comp, value: comp }))}
                    />
                </Form.Item>

                <Form.Item
                    name="skills"
                    label={t('skills')}
                >
                    <Select
                        mode="multiple"
                        options={mockData.skills.map(skill => ({ label: skill, value: skill }))}
                    />
                </Form.Item>

                <Form.Item
                    name="frequency"
                    label={t('notificationFrequency')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Radio.Group>
                        <Radio value="weekly">{t('weekly')}</Radio>
                        <Radio value="biweekly">{t('biweekly')}</Radio>
                    </Radio.Group>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export const CompanyModal: React.FC<SubscriptionModalProps> = ({ onCancel, onSubmit }) => {
    const { t } = useTranslation();
    const [form] = Form.useForm();

    const handleSubmit = () => {
        form.validateFields().then(onSubmit);
    };

    return (
        <Modal
            title={t('companySubText')}
            open={true}
            onCancel={onCancel}
            footer={[
                <Button key="cancel" onClick={onCancel}>
                    {t('cancel')}
                </Button>,
                <Button key="submit" type="primary" onClick={handleSubmit}>
                    {t('save')}
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="companies"
                    label={t('companies')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Select
                        mode="multiple"
                        options={mockData.companies.map(comp => ({ label: comp, value: comp }))}
                    />
                </Form.Item>

                <Form.Item
                    name="categories"
                    label={t('categories')}
                >
                    <Select
                        mode="multiple"
                        options={mockData.categories.map(cat => ({ label: cat, value: cat }))}
                    />
                </Form.Item>

                <Form.Item
                    name="skills"
                    label={t('skills')}
                >
                    <Select
                        mode="multiple"
                        options={mockData.skills.map(skill => ({ label: skill, value: skill }))}
                    />
                </Form.Item>

                <Form.Item
                    name="frequency"
                    label={t('notificationFrequency')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Radio.Group>
                        <Radio value="weekly">{t('weekly')}</Radio>
                        <Radio value="biweekly">{t('biweekly')}</Radio>
                    </Radio.Group>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export const SkillModal: React.FC<SubscriptionModalProps> = ({ onCancel, onSubmit }) => {
    const { t } = useTranslation();
    const [form] = Form.useForm();

    const handleSubmit = () => {
        form.validateFields().then(onSubmit);
    };

    return (
        <Modal
            title={t('skillSubText')}
            open={true}
            onCancel={onCancel}
            footer={[
                <Button key="cancel" onClick={onCancel}>
                    {t('cancel')}
                </Button>,
                <Button key="submit" type="primary" onClick={handleSubmit}>
                    {t('save')}
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="skills"
                    label={t('skills')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Select
                        mode="multiple"
                        options={mockData.skills.map(skill => ({ label: skill, value: skill }))}
                    />
                </Form.Item>

                <Form.Item
                    name="categories"
                    label={t('categories')}
                >
                    <Select
                        mode="multiple"
                        options={mockData.categories.map(cat => ({ label: cat, value: cat }))}
                    />
                </Form.Item>

                <Form.Item
                    name="companies"
                    label={t('companies')}
                >
                    <Select
                        mode="multiple"
                        options={mockData.companies.map(comp => ({ label: comp, value: comp }))}
                    />
                </Form.Item>

                <Form.Item
                    name="frequency"
                    label={t('notificationFrequency')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <Radio.Group>
                        <Radio value="weekly">{t('Weekly')}</Radio>
                        <Radio value="biweekly">{t('Bi-weekly')}</Radio>
                    </Radio.Group>
                </Form.Item>
            </Form>
        </Modal>
    );
}; 