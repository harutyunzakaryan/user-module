import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useThemeToken } from '../../hooks/useThemeToken';
import {
    Radio,
    Input,
    Button,
    Space,
    Select,
    Tooltip,
    Form,
    Checkbox,
    Typography,
    Modal,
    Card,
} from '@hkarapetyan/react-component';
import {
    EditOutlined,
    QuestionCircleOutlined,
    SearchOutlined,
    CheckOutlined,
} from '@ant-design/icons';
import Heading from '../../components/Heading';
import styles from './ProfileSettings.module.css';
import CustomTitle from '../../components/CustomTitle/CustomTitle';
import { useClientApi } from '../../api/clientApi';
import FormError from '../../components/FormError';
import { message } from '../../components/Message';
interface TimeZoneOption {
    label: string;
    value: string;
}

interface PasswordFormValues {
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
}

interface EmailFormValues {
    currentPassword: string;
    newEmail: string;
}

interface Company {
    name: string;
    id: string;
}

type CommunicationMethodType = 'email' | 'sms' | 'viber' | 'whatsapp' | 'telegram' | 'none';
type LanguageType = 'english' | 'armenian' | 'russian';

interface ApiError {
    key: string;
    message: string;
}

const ProfileSettings: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const [communicationMethod, setCommunicationMethod] = useState<CommunicationMethodType[]>([
        'email',
    ]);
    const [language, setLanguage] = useState<LanguageType>('english');
    const [form] = Form.useForm();
    const { Text } = Typography;
    const [timeZone, setTimeZone] = useState<TimeZoneOption['value'] | undefined>(undefined);
    const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [showEmailForm, setShowEmailForm] = useState(false);
    const [passwordForm] = Form.useForm<PasswordFormValues>();
    const [emailForm] = Form.useForm<EmailFormValues>();
    const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
    const [searchCompany, setSearchCompany] = useState('');
    const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
    const [tempSelectedCompanies, setTempSelectedCompanies] = useState<string[]>([]);
    const { changeEmail, changePassword } = useClientApi();
    const [formError, setFormError] = useState<ApiError[] | null>(null);
    const timeZoneOptions: TimeZoneOption[] = [
        { label: 'UTC−08:00 Pacific Time (US & Canada)', value: 'PST' },
        { label: 'UTC−05:00 Eastern Time (US & Canada)', value: 'EST' },
        { label: 'UTC+01:00 Central European Time', value: 'CET' },
        { label: 'UTC+04:00 Moscow Time', value: 'MSK' },
    ];

    const companies: Company[] = [
        { name: 'INGO ARMENIA Insurance CJSC', id: 'ingo' },
        { name: 'GNC-ALFA CJSC, Rostelecom Arm', id: 'gnc' },
        { name: 'Fast Credit Capital UCO CJSC', id: 'fcc' },
        { name: 'Պարսպաքնին Կոմիտեա', id: 'pk' },
        { name: 'Tourxel', id: 'tourxel' },
        { name: 'FYG', id: 'fyg' },
        { name: 'BARSIS LLC', id: 'barsis' },
        { name: 'DEEPRED', id: 'deepred' },
        { name: 'STAFF', id: 'staff' },
    ];

    const filteredCompanies = companies.filter((company) =>
        company.name.toLowerCase().includes(searchCompany.toLowerCase()),
    );

    const handleModalOpen = () => {
        setTempSelectedCompanies([...selectedCompanies]);
        setIsCompanyModalOpen(true);
    };

    const handleModalCancel = () => {
        setTempSelectedCompanies([]);
        setIsCompanyModalOpen(false);
    };

    const handleHide = () => {
        setSelectedCompanies([...tempSelectedCompanies]);
        setIsCompanyModalOpen(false);
    };

    const toggleCompanySelection = (companyId: string) => {
        setTempSelectedCompanies((prev) =>
            prev.includes(companyId) ? prev.filter((id) => id !== companyId) : [...prev, companyId],
        );
    };

    const handleDeactivate = () => {
        setIsDeactivateModalOpen(false);
    };

    const handlePasswordChange = async (values: PasswordFormValues) => {
        setFormError(null);
        try {
            await changePassword({
                oldPassword: values.oldPassword,
                newPassword: values.newPassword,
                confirmPassword: values.confirmPassword,
            });
            passwordForm.resetFields();
            setShowPasswordForm(false);
            message.success(t('password_change_success'));
        } catch (error: any) {
            message.error(t('Something went wrong'));
            try {
                const errorString = error.toString().replace('Error: ', '');
                setFormError(JSON.parse(errorString));
            } catch (parseError) {
                console.error('Failed to parse error:', parseError);
            }
        }
    };

    const handleEmailChange = async (values: EmailFormValues) => {
        setFormError(null);
        try {
            await changeEmail({
                currentPassword: values.currentPassword,
                email: values.newEmail,
            });
            emailForm.resetFields();
            setShowEmailForm(false);
        } catch (error: any) {
            try {
                const errorString = error.toString().replace('Error: ', '');
                setFormError(JSON.parse(errorString));
            } catch (parseError) {
                console.error('Failed to parse error:', parseError);
                message.error(t('email_change_failed'));
            }
        }
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('profileSettings')}</Heading>
            <CustomTitle title={t('profile')} />

            <Form form={form} layout="vertical">
                <div>
                    <div className="mb-16">
                        <Typography.Text strong>{t('profileHeading1')}</Typography.Text>
                        <Tooltip className="ml-4" title={t('profileHeading1Tooltip')}>
                            <QuestionCircleOutlined />
                        </Tooltip>
                    </div>

                    <Text>{t('profileHeading1Desc')}</Text>

                    <Form.Item className="mt-8">
                        <Radio.Group defaultValue="private">
                            <Space>
                                <Radio value="public">{t('public')}</Radio>
                                <Radio value="private">{t('private')}</Radio>
                            </Space>
                        </Radio.Group>
                    </Form.Item>
                </div>

                <div className="mb-16">
                    <div>
                        <Text strong className="mb-10 d-block">
                            {t('profileHeading2')}
                        </Text>
                        <Button
                            type="link"
                            style={{ float: 'right' }}
                            icon={<EditOutlined />}
                            onClick={handleModalOpen}
                        >
                            {t('edit')}
                        </Button>
                    </div>
                    <Space className="mb-10" wrap>
                        {selectedCompanies.length > 0 ? (
                            selectedCompanies.map((companyId) => {
                                const company = companies.find((c) => c.id === companyId);
                                return company ? (
                                    <Button key={company.id}>{company.name}</Button>
                                ) : null;
                            })
                        ) : (
                            <Text className="fs-16" type="secondary">
                                {t('noCompaniesSelected')}
                            </Text>
                        )}
                    </Space>
                </div>

                <div>
                    <Text className="d-block mb-10" strong>
                        {t('profileHeading3')}
                    </Text>
                    <Text className="d-block mb-10">{t('profileHeading3Desc')}</Text>
                    <Form.Item>
                        <Space direction="vertical">
                            <Checkbox.Group
                                className="mt-8 mb-20"
                                value={communicationMethod}
                                onChange={(values) =>
                                    setCommunicationMethod(values as CommunicationMethodType[])
                                }
                                options={[
                                    { label: 'Email', value: 'email' },
                                    { label: 'SMS', value: 'sms' },
                                    { label: 'Viber', value: 'viber' },
                                    { label: 'WhatsApp', value: 'whatsapp' },
                                    { label: 'Telegram', value: 'telegram' },
                                    { label: t('noCommunication'), value: 'none' },
                                ]}
                            />

                            <Space align="start" className="mt-20">
                                <div className={styles.minWidthLabel}>{t('email')}</div>
                                <Input className={styles.minWidthInput} />
                                <Button size="middle">{t('save')}</Button>
                            </Space>
                            <Space align="start">
                                <div className={styles.minWidthLabel}>SMS</div>
                                <Input className={styles.minWidthInput} />
                                <Button size="middle">{t('save')}</Button>
                            </Space>
                        </Space>
                    </Form.Item>
                </div>

                <div className={styles.positionRight}>
                    <Button type="primary">{t('save')}</Button>
                </div>
            </Form>
            <CustomTitle title={t('language')} />
            <Form>
                <Text className="d-block mb-10" strong>
                    {t('profileHeading4')}
                </Text>
                <Text className="d-block mb-10">{t('profileHeading4Desc')}</Text>
                <Form.Item>
                    <Space direction="vertical">
                        <Radio.Group
                            value={language}
                            onChange={(e) => setLanguage(e.target.value as LanguageType)}
                            options={[
                                { label: 'English', value: 'english' },
                                { label: 'Armenian', value: 'armenian' },
                                { label: 'Russian', value: 'russian' },
                            ]}
                        />
                    </Space>
                </Form.Item>

                <Text className="d-block mb-10" strong>
                    {t('profileHeading5')}
                </Text>
                <Text className="d-block mb-10">{t('profileHeading5Desc')}</Text>
                <Form.Item>
                    <Select
                        className={`${styles.minWidthInput} mb-20`}
                        options={timeZoneOptions}
                        value={timeZone}
                        onChange={(value) => setTimeZone(value)}
                    />

                    <div className={styles.positionRight}>
                        <Button type="primary">{t('save')}</Button>
                    </div>
                </Form.Item>
            </Form>

            <CustomTitle title={t('confidential')} />

            <Text className="d-block mb-10" strong>
                {t('profileHeading6')}
            </Text>
            <Text className="d-block mb-10">{t('profileHeading6Desc')}</Text>
            {!showPasswordForm && (
                <Button danger className="mb-20" onClick={() => setShowPasswordForm(true)}>
                    {t('changePassword')}
                </Button>
            )}
            {showPasswordForm && (
                <Form
                    form={passwordForm}
                    layout="vertical"
                    onFinish={handlePasswordChange}
                    className="mb-20"
                >
                    <Form.Item
                        name="oldPassword"
                        label={t('oldPassword')}
                        rules={[{ required: true, message: t('required') }]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        name="newPassword"
                        label={t('newPassword')}
                        rules={[{ required: true, message: t('required') }]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        name="confirmPassword"
                        label={t('confirmPassword')}
                        dependencies={['newPassword']}
                        rules={[
                            { required: true, message: t('required') },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('newPassword') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('Passwords do not match!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                {t('save')}
                            </Button>
                            <Button onClick={() => setShowPasswordForm(false)}>
                                {t('cancel')}
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            )}

            <Text className="d-block mb-10" strong>
                {t('profileHeading7')}
            </Text>
            <Text className="d-block mb-10">{t('profileHeading7Desc')}</Text>
            {!showEmailForm && (
                <Button danger className="mb-20" onClick={() => setShowEmailForm(true)}>
                    {t('changeEmail')}
                </Button>
            )}
            {showEmailForm && (
                <Form
                    form={emailForm}
                    layout="vertical"
                    onFinish={handleEmailChange}
                    className="mb-20"
                >
                    <Form.Item
                        name="currentPassword"
                        label={t('currentPassword')}
                        rules={[{ required: true, message: t('required') }]}
                    >
                        <Input.Password placeholder={t('type')} />
                    </Form.Item>
                    <Form.Item
                        name="newEmail"
                        label={t('newEmail')}
                        rules={[
                            { required: true, message: t('required') },
                            { type: 'email', message: t('validEmail') },
                        ]}
                    >
                        <Input placeholder={t('type')} />
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                {t('save')}
                            </Button>
                            <Button onClick={() => setShowEmailForm(false)}>{t('cancel')}</Button>
                        </Space>
                    </Form.Item>
                    <FormError error={formError} />
                </Form>
            )}

            <Text className="d-block mb-10" strong>
                {t('profileHeading8')}
            </Text>
            <Text className="d-block mb-10">
                <Tooltip className="mr-4" title={t('profileHeading8Tooltip')}>
                    <QuestionCircleOutlined />
                </Tooltip>
                {t('profileHeading8Desc')}
            </Text>
            <Button danger className="mb-20" onClick={() => setIsDeactivateModalOpen(true)}>
                {t('deactivate')}
            </Button>

            <Modal
                title={t('deactivate')}
                open={isDeactivateModalOpen}
                onCancel={() => setIsDeactivateModalOpen(false)}
                footer={[
                    <Button key="cancel" onClick={() => setIsDeactivateModalOpen(false)}>
                        {t('cancel')}
                    </Button>,
                    <Button key="deactivate" danger type="primary" onClick={handleDeactivate}>
                        {t('deactivate')}
                    </Button>,
                ]}
            >
                <p>
                    Are you sure you want to deactivate your profile? After you deactivate your
                    profile you will no longer be able to sign in to your account. You will have to
                    contact us to activate it again.
                </p>
            </Modal>

            <Text className="d-block mb-10" strong>
                {t('profileHeading9')}
            </Text>
            <Text className="d-block mb-10">
                <Tooltip className="mr-4" title={t('profileHeading9Tooltip')}>
                    <QuestionCircleOutlined />
                </Tooltip>
                {t('profileHeading9Desc')}
            </Text>

            <Modal
                title={t('hideActivelySearching')}
                open={isCompanyModalOpen}
                onCancel={handleModalCancel}
                footer={[
                    <Button key="cancel" onClick={handleModalCancel}>
                        {t('cancel')}
                    </Button>,
                    <Button key="hide" type="primary" onClick={handleHide}>
                        {t('hide')}
                    </Button>,
                ]}
            >
                <div className={styles.searchWrapper}>
                    <Input
                        prefix={<SearchOutlined />}
                        placeholder={t('searchCompanies')}
                        value={searchCompany}
                        onChange={(e) => setSearchCompany(e.target.value)}
                        className="mb-16"
                    />
                    <div className={styles.companiesList}>
                        {filteredCompanies.map((company) => (
                            <div
                                key={company.id}
                                className={styles.companyItem}
                                onClick={() => toggleCompanySelection(company.id)}
                            >
                                <span>{company.name}</span>
                                {tempSelectedCompanies.includes(company.id) && (
                                    <CheckOutlined color="green" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ProfileSettings;
