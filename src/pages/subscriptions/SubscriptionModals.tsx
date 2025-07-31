import React, { useState, useEffect } from 'react';
import { Modal, Select, Radio, Form, Button, Spin, Tooltip } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { useClientApi } from '../../api/clientApi';
import { InfoCircleOutlined } from '@ant-design/icons';
interface FormValues {
    categories?: number[];
    companies?: number[];
    skills?: number[];
    frequency: number;
}

interface SubscriptionModalProps {
    onCancel: () => void;
    onSubmit: (values: FormValues & { type: number }) => void;
    initialValues?: {
        id?: string;
        categories?: { id: number; title: string }[];
        companies?: { id: number; title: string }[];
        skills?: { id: number; title: string }[];
        frequency?: number;
    };
}

interface Title {
    en: string;
    am: string;
    ru: string;
    [key: string]: string;
}

interface SkillData {
    title: string;
    description?: string;
}

interface KnowledgeData {
    title: string;
    description?: string;
    level?: number;
}

interface DataItem {
    id: number;
    title?: Title;
    skillData?: SkillData;
    knowledgeData?: KnowledgeData;
    skills?: Array<{
        id: number;
        title: {
            en: string;
            am: string;
            ru: string;
        };
        type: number;
        categories: any[];
        updated_at: number;
    }>;
}

interface CompanyResponse {
    companies: DataItem[];
}

const SUBSCRIPTION_TYPES = {
    COMPANY: 1,
    CATEGORY: 2,
    SKILL: 3,
} as const;

export const CategoryModal: React.FC<SubscriptionModalProps> = ({
    onCancel,
    onSubmit,
    initialValues,
}) => {
    const { t, i18n } = useTranslation();
    const [form] = Form.useForm();
    const { getCategories, getCompanies, getSkills } = useClientApi();
    const [categories, setCategories] = useState<DataItem[]>([]);
    const [companies, setCompanies] = useState<DataItem[]>([]);
    const [skills, setSkills] = useState<
        Array<{
            id: number;
            title: {
                en: string;
                am: string;
                ru: string;
            };
            type: number;
            categories: any[];
            updated_at: number;
        }>
    >([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [categoriesRes, companiesRes, skillsRes] = (await Promise.all([
                    getCategories(),
                    getCompanies(),
                    getSkills(),
                ])) as [
                    DataItem[],
                    CompanyResponse,
                    {
                        skills: Array<{
                            id: number;
                            title: {
                                en: string;
                                am: string;
                                ru: string;
                            };
                            type: number;
                            categories: any[];
                            updated_at: number;
                        }>;
                    },
                ];

                setCategories(categoriesRes || []);
                setCompanies(companiesRes.companies || []);
                setSkills(skillsRes.skills || []);

                if (initialValues) {
                    const formValues = {
                        category: initialValues.categories?.map((cat) => cat.id),
                        companies: initialValues.companies?.map((comp) => comp.id),
                        skills: initialValues.skills?.map((skill: { id: number }) => skill.id),
                        frequency: initialValues.frequency || 1,
                    };
                    form.setFieldsValue(formValues);
                }
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = () => {
        form.validateFields().then((values) =>
            onSubmit({ ...values, type: SUBSCRIPTION_TYPES.CATEGORY }),
        );
    };

    return (
        <Modal
            title={
                <div>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: '8px' }}>
                        {initialValues?.id ? t('subEditModalTitle') : t('subModalTitle')}
                    </div>
                    <div
                        style={{
                            fontSize: 14,
                            color: '#888',
                            marginBottom: '12px',
                            fontWeight: '200',
                        }}
                    >
                        {t('categorySubText')}
                    </div>
                </div>
            }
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
            <Spin spinning={loading}>
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="category"
                        label={
                            <span>
                                {t('categories')}
                                <Tooltip title={t('subCategoryTooltip')}>
                                    <InfoCircleOutlined style={{ marginLeft: 6 }} />
                                </Tooltip>
                            </span>
                        }
                        rules={
                            !initialValues?.id
                                ? [{ required: true, message: t('required') }]
                                : undefined
                        }
                    >
                        <Select
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={categories.map((cat) => ({
                                label: cat.title?.[i18n.language as keyof Title] || cat.title?.en,
                                value: cat.id,
                            }))}
                            placeholder={t('allCategories')}
                        />
                    </Form.Item>

                    <Form.Item name="companies" label={t('companies')} style={{ paddingLeft: 20 }}>
                        <Select
                            mode="multiple"
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={companies.map((comp) => ({
                                label: comp.title?.[i18n.language as keyof Title] || comp.title?.en,
                                value: comp.id,
                            }))}
                            placeholder={t('allCompanies')}
                        />
                    </Form.Item>

                    <Form.Item name="skills" label={t('skills')} style={{ paddingLeft: 20 }}>
                        <Select
                            mode="multiple"
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={skills.map((skill) => ({
                                label: skill.title
                                    ? skill.title[i18n.language as string] || skill.title.en
                                    : '',
                                value: skill.id,
                            }))}
                            placeholder={t('allSkills')}
                        />
                    </Form.Item>

                    <Form.Item
                        name="frequency"
                        label={t('notificationFrequency')}
                        rules={
                            !initialValues?.id
                                ? [{ required: true, message: t('required') }]
                                : undefined
                        }
                    >
                        <Radio.Group>
                            <Radio value={1}>{t('weekly')}</Radio>
                            <Radio value={2}>{t('biweekly')}</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    );
};

export const CompanyModal: React.FC<SubscriptionModalProps> = ({
    onCancel,
    onSubmit,
    initialValues,
}) => {
    const { t, i18n } = useTranslation();
    const [form] = Form.useForm();
    const { getCategories, getCompanies, getSkills } = useClientApi();
    const [categories, setCategories] = useState<DataItem[]>([]);
    const [companies, setCompanies] = useState<DataItem[]>([]);
    const [skills, setSkills] = useState<DataItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [categoriesRes, companiesRes, skillsRes] = (await Promise.all([
                    getCategories(),
                    getCompanies(),
                    getSkills(),
                ])) as [DataItem[], CompanyResponse, DataItem[]];

                setCategories(categoriesRes || []);
                setCompanies(companiesRes.companies || []);
                setSkills(skillsRes.skills || []);

                if (initialValues) {
                    const formValues = {
                        category: initialValues.categories?.map((cat) => cat.id),
                        companies: initialValues.companies?.map((comp) => comp.id),
                        skills: initialValues.skills?.map((skill: { id: number }) => skill.id),
                        frequency: initialValues.frequency || 1,
                    };
                    form.setFieldsValue(formValues);
                }
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = () => {
        form.validateFields().then((values) =>
            onSubmit({ ...values, type: SUBSCRIPTION_TYPES.COMPANY }),
        );
    };

    return (
        <Modal
            title={
                <div>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: '8px' }}>
                        {initialValues?.id ? t('subEditModalTitle') : t('subModalTitle')}
                    </div>
                    <div
                        style={{
                            fontSize: 14,
                            color: '#888',
                            marginBottom: '12px',
                            fontWeight: 200,
                        }}
                    >
                        {t('companySubText')}
                    </div>
                </div>
            }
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
            <Spin spinning={loading}>
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="companies"
                        label={
                            <span>
                                {t('companies')}
                                <Tooltip title={t('subCompanyTooltip')}>
                                    <InfoCircleOutlined style={{ marginLeft: 6 }} />
                                </Tooltip>
                            </span>
                        }
                        rules={
                            !initialValues?.id
                                ? [{ required: true, message: t('required') }]
                                : undefined
                        }
                    >
                        <Select
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={companies.map((comp) => ({
                                label: comp.title?.[i18n.language as keyof Title] || comp.title?.en,
                                value: comp.id,
                            }))}
                            placeholder={t('allCompanies')}
                        />
                    </Form.Item>

                    <Form.Item name="category" label={t('categories')} style={{ paddingLeft: 20 }}>
                        <Select
                            mode="multiple"
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={categories.map((cat) => ({
                                label: cat.title?.[i18n.language as keyof Title] || cat.title?.en,
                                value: cat.id,
                            }))}
                            placeholder={t('allCategories')}
                        />
                    </Form.Item>

                    <Form.Item name="skills" label={t('skills')} style={{ paddingLeft: 20 }}>
                        <Select
                            mode="multiple"
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={skills.map((skill) => ({
                                label: skill.title
                                    ? skill.title[i18n.language as string] || skill.title.en
                                    : '',
                                value: skill.id,
                            }))}
                            placeholder={t('allSkills')}
                        />
                    </Form.Item>

                    <Form.Item
                        name="frequency"
                        label={t('notificationFrequency')}
                        rules={
                            !initialValues?.id
                                ? [{ required: true, message: t('required') }]
                                : undefined
                        }
                    >
                        <Radio.Group>
                            <Radio value={1}>{t('weekly')}</Radio>
                            <Radio value={2}>{t('biweekly')}</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    );
};

export const SkillModal: React.FC<SubscriptionModalProps> = ({
    onCancel,
    onSubmit,
    initialValues,
}) => {
    const { t, i18n } = useTranslation();
    const [form] = Form.useForm();
    const { getCategories, getCompanies, getSkills } = useClientApi();
    const [categories, setCategories] = useState<DataItem[]>([]);
    const [companies, setCompanies] = useState<DataItem[]>([]);
    const [skills, setSkills] = useState<DataItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [categoriesRes, companiesRes, skillsRes] = (await Promise.all([
                    getCategories(),
                    getCompanies(),
                    getSkills(),
                ])) as [DataItem[], CompanyResponse, DataItem[]];

                setCategories(categoriesRes || []);
                setCompanies(companiesRes.companies || []);
                setSkills(skillsRes.skills || []);

                if (initialValues) {
                    const formValues = {
                        category: initialValues.categories?.map((cat) => cat.id),
                        companies: initialValues.companies?.map((comp) => comp.id),
                        skills: initialValues.skills?.map((skill: { id: number }) => skill.id),
                        frequency: initialValues.frequency || 1,
                    };
                    form.setFieldsValue(formValues);
                }
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = () => {
        form.validateFields().then((values) =>
            onSubmit({ ...values, type: SUBSCRIPTION_TYPES.SKILL }),
        );
    };

    return (
        <Modal
            title={
                <div>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: '8px' }}>
                        {initialValues?.id ? t('subEditModalTitle') : t('subModalTitle')}
                    </div>
                    <div
                        style={{
                            fontSize: 14,
                            color: '#888',
                            marginBottom: '12px',
                            fontWeight: 200,
                        }}
                    >
                        {t('skillSubText')}
                    </div>
                </div>
            }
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
            <Spin spinning={loading}>
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="skills"
                        label={
                            <span>
                                {t('skills')}
                                <Tooltip title={t('subSkillTooltip')}>
                                    <InfoCircleOutlined style={{ marginLeft: 6 }} />
                                </Tooltip>
                            </span>
                        }
                        rules={
                            !initialValues?.id
                                ? [{ required: true, message: t('required') }]
                                : undefined
                        }
                    >
                        <Select
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={skills.map((skill) => ({
                                label: skill.title
                                    ? skill.title[i18n.language as string] || skill.title.en
                                    : '',
                                value: skill.id,
                            }))}
                            placeholder={t('allSkills')}
                        />
                    </Form.Item>

                    <Form.Item name="category" label={t('categories')} style={{ paddingLeft: 20 }}>
                        <Select
                            mode="multiple"
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={categories.map((cat) => ({
                                label: cat.title?.[i18n.language as keyof Title] || cat.title?.en,
                                value: cat.id,
                            }))}
                            placeholder={t('allCategories')}
                        />
                    </Form.Item>

                    <Form.Item name="companies" label={t('companies')} style={{ paddingLeft: 20 }}>
                        <Select
                            mode="multiple"
                            showSearch
                            filterOption={(input, option) =>
                                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            options={companies.map((comp) => ({
                                label: comp.title?.[i18n.language as keyof Title] || comp.title?.en,
                                value: comp.id,
                            }))}
                            placeholder={t('allCompanies')}
                        />
                    </Form.Item>

                    <Form.Item
                        name="frequency"
                        label={t('notificationFrequency')}
                        rules={
                            !initialValues?.id
                                ? [{ required: true, message: t('required') }]
                                : undefined
                        }
                    >
                        <Radio.Group>
                            <Radio value={1}>{t('weekly')}</Radio>
                            <Radio value={2}>{t('biweekly')}</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    );
};
