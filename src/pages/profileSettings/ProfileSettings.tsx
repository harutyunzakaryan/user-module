import React, { useState, useEffect, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { useThemeToken } from '../../hooks/useThemeToken';
import {
    Radio,
    Input,
    Button,
    Space,
    Tooltip,
    Form,
    Checkbox,
    Typography,
    Modal,
    Grid,
} from '@hkarapetyan/react-component';
import {
    EditOutlined,
    QuestionCircleOutlined,
    SearchOutlined,
    CheckOutlined,
} from '@ant-design/icons';
import { Images } from '../../assets/images';
import Heading from '../../components/Heading';
import styles from './ProfileSettings.module.css';
import CustomTitle from '../../components/CustomTitle';
import { useClientApi } from '../../api/clientApi';
import { message } from '../../components/Message';
import { AuthContext } from '../../context/AuthContext';
import Title from 'antd/es/typography/Title';
import PhoneInput from '../../components/PhoneInput';
import {
    emailValidationRule,
    phoneValidationRule,
    CountryCode,
    getCountryCallingCode,
} from '../../utils/validation';
import { parsePhoneNumber } from 'libphonenumber-js';
interface TimeZoneOption {
    label: string;
    value: string;
}

interface PasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

interface EmailFormValues {
    currentPassword: string;
    newEmail: string;
    oldEmail: string;
}

interface Company {
    name: string;
    id: string;
}

interface CompanyResponse {
    companies: Array<{
        id: number;
        title: {
            en?: string;
        };
    }>;
}

type CommunicationMethodType = 'email' | 'sms' | 'viber' | 'whatsapp' | 'telegram' | 'none';
type LanguageType = 'english' | 'armenian' | 'russian';

interface ApiError {
    key: string;
    message: string;
}

interface Communications {
    sms: string;
    email: string;
    viber: string;
    whatsapp: string;
    telegram: string;
}

const ProfileSettings: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const [communicationMethod, setCommunicationMethod] = useState<CommunicationMethodType[]>([]);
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
    const [phoneCountryCodes, setPhoneCountryCodes] = useState<Record<string, CountryCode>>({
        sms: 'AM',
        viber: 'AM',
        whatsapp: 'AM',
    });
    const {
        changeEmail,
        changePassword,
        hideCompanies,
        getCompanies,
        changeProfilePrivancySettings,
        changeCommunicationLanguage,
        deactivateProfile,
        setCommunications,
        getCommunications,
    } = useClientApi();
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(false);
    const authContext = useContext(AuthContext);
    const [deactivateForm] = Form.useForm();
    const [isPrivate, setIsPrivate] = useState<number | undefined>(undefined);
    const [preferredLanguage, setPreferredLanguage] = useState<string | undefined>(undefined);
    const [originalLanguage, setOriginalLanguage] = useState<string | undefined>(undefined);
    const { useBreakpoint } = Grid;
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const [communications, setCommunicationsState] = useState<Communications>({
        sms: '',
        email: '',
        viber: '',
        whatsapp: '',
        telegram: '',
    });
    const refreshUser = authContext?.refreshUser;
    const [originalCommunicationMethod, setOriginalCommunicationMethod] = useState<
        CommunicationMethodType[]
    >([]);
    const [originalCommunicationValues, setOriginalCommunicationValues] = useState<
        Record<string, string>
    >({});
    const [originalPhoneCountryCodes, setOriginalPhoneCountryCodes] = useState<
        Record<string, CountryCode>
    >({});

    useEffect(() => {
        const fetchCompanies = async () => {
            setLoading(true);
            try {
                const response = await getCompanies();
                const companiesData = (response as CompanyResponse).companies.map((company) => ({
                    name: company.title?.en || '',
                    id: company.id.toString(),
                }));
                setCompanies(companiesData);
            } catch (error) {
                console.error('Failed to fetch companies:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCompanies();
        refreshUser?.();
    }, []);

    useEffect(() => {
        if (authContext?.authData?.user?.hidden_companies) {
            const hiddenCompaniesArray = authContext.authData.user.hidden_companies.map((company) =>
                company.id.toString(),
            );
            setSelectedCompanies(hiddenCompaniesArray);
            setTempSelectedCompanies(hiddenCompaniesArray);
        }
    }, [authContext]);

    useEffect(() => {
        if (authContext?.authData?.user?.is_private !== undefined) {
            setIsPrivate(Number(authContext.authData.user.is_private));
        }
    }, [authContext?.authData?.user?.is_private]);

    useEffect(() => {
        if (authContext?.authData?.user?.preferred_language_id !== undefined) {
            const langId = authContext.authData.user.preferred_language_id.toString();
            setPreferredLanguage(langId);
            setOriginalLanguage(langId);
        }
    }, [authContext?.authData?.user?.preferred_language_id]);

    useEffect(() => {
        const fetchCommunications = async () => {
            try {
                const response = (await getCommunications({})) as Array<{
                    name: string;
                    username: string;
                }>;
                if (response?.length) {
                    const methods = response.filter((r) => r.username).map((r) => r.name);
                    setCommunicationMethod(
                        methods.length ? (methods as CommunicationMethodType[]) : ['none'],
                    );

                    const values = response.reduce(
                        (acc, curr) => {
                            if (curr.name === 'email') {
                                acc[curr.name] = curr.username;
                            } else if (curr.username?.startsWith('+')) {
                                try {
                                    const phoneNumber = parsePhoneNumber(curr.username);
                                    if (phoneNumber) {
                                        const nationalNumber = phoneNumber.nationalNumber.replace(
                                            /[^0-9]/g,
                                            '',
                                        );
                                        acc[curr.name] = nationalNumber;

                                        const countryCode = phoneNumber.country || 'AM';
                                        setPhoneCountryCodes((prev) => ({
                                            ...prev,
                                            [curr.name]: countryCode,
                                        }));
                                        setOriginalPhoneCountryCodes((prev) => ({
                                            ...prev,
                                            [curr.name]: countryCode,
                                        }));
                                    } else {
                                        acc[curr.name] = curr.username
                                            .slice(1)
                                            .replace(/[^0-9]/g, '');
                                    }
                                } catch (err) {
                                    acc[curr.name] = curr.username.slice(1).replace(/[^0-9]/g, '');
                                }
                            } else {
                                acc[curr.name] = curr.username;
                            }
                            return acc;
                        },
                        {} as Record<string, string>,
                    );
                    form.setFieldsValue(values);
                    setOriginalCommunicationMethod(
                        methods.length ? (methods as CommunicationMethodType[]) : ['none'],
                    );
                    setOriginalCommunicationValues(values);
                } else {
                    setCommunicationMethod(['none']);
                    setOriginalCommunicationMethod(['none']);
                }
            } catch (error) {
                message.error(t('error'));
            }
        };
        fetchCommunications();
    }, []);

    const handleSaveCommunications = async () => {
        try {
            const fields = await form.validateFields();
            type CommunicationPayload = Array<{
                name: Exclude<CommunicationMethodType, 'none'>;
                username: string;
            }>;
            const payload: CommunicationPayload = communicationMethod
                .filter((method) => method !== 'none')
                .map((method) => {
                    if (!fields[method]) {
                        return null;
                    }

                    let username = fields[method];
                    if (method !== 'email') {
                        const hasPlus = username.startsWith('+');
                        const cleanNumber = username.replace(/[^0-9]/g, '');
                        if (!cleanNumber) {
                            return null;
                        }

                        if (!hasPlus) {
                            const callingCode = getCountryCallingCode(
                                phoneCountryCodes[method] || 'US',
                            );
                            username = `+${callingCode}${cleanNumber}`;
                        } else {
                            username = `+${cleanNumber}`;
                        }
                    }
                    return {
                        name: method,
                        username,
                    };
                })
                .filter(
                    (
                        item,
                    ): item is {
                        name: Exclude<CommunicationMethodType, 'none'>;
                        username: string;
                    } => item !== null,
                );

            await setCommunications(payload as unknown as Record<string, string>);
            setOriginalCommunicationMethod(communicationMethod);
            setOriginalCommunicationValues(fields);
            message.success(t('success'));
        } catch (error) {
            message.error(t('error'));
        }
    };

    const handleCommunicationChange = (type: 'sms' | 'email', value: string) => {
        setCommunicationsState((prev) => ({
            ...prev,
            [type]: value,
        }));
    };

    const hiddenCompanies = authContext?.authData?.user?.hidden_companies;
    const timeZoneOptions: TimeZoneOption[] = [
        { label: 'UTC−08:00 Pacific Time (US & Canada)', value: 'PST' },
        { label: 'UTC−05:00 Eastern Time (US & Canada)', value: 'EST' },
        { label: 'UTC+01:00 Central European Time', value: 'CET' },
        { label: 'UTC+04:00 Moscow Time', value: 'MSK' },
    ];

    const handleCompanyModalOpen = () => {
        setTempSelectedCompanies(selectedCompanies);
        setIsCompanyModalOpen(true);
    };

    const handleCompanyModalClose = () => {
        setTempSelectedCompanies(selectedCompanies);
        setIsCompanyModalOpen(false);
    };

    const handleHide = async () => {
        try {
            const companyIds = tempSelectedCompanies.map((id) => Number(id));
            await hideCompanies({ companies: companyIds });
            setSelectedCompanies([...tempSelectedCompanies]);
            setIsCompanyModalOpen(false);
            message.success(t('success'));
        } catch (error) {
            console.error('Failed to hide companies:', error);
            message.error(t('error'));
        }
    };

    const toggleCompanySelection = (companyId: string) => {
        setTempSelectedCompanies((prev) => {
            if (prev.includes(companyId)) {
                return prev.filter((id) => id !== companyId);
            } else {
                if (prev.length >= 10) {
                    message.warning(t('maxCompaniesSelected'));
                    return prev;
                }
                return [...prev, companyId];
            }
        });
    };

    const handleDeactivate = async () => {
        try {
            const values = await deactivateForm.validateFields();
            await deactivateProfile({ password: values.password });
            setIsDeactivateModalOpen(false);
            message.success(t('success'));
        } catch (error: any) {
            console.error('Failed to deactivate profile:', error);
            try {
                const errorString = error.toString().replace('Error: ', '');
                const parsedError = JSON.parse(errorString);
                message.error(parsedError[0]?.message || t('error'));
            } catch (parseError) {
                console.error('Failed to parse error:', parseError);
            }
        }
    };

    const handlePasswordChange = async (values: PasswordFormValues) => {
        try {
            await changePassword({
                currentPassword: values.currentPassword,
                newPassword: values.newPassword,
                confirmPassword: values.confirmPassword,
            });
            passwordForm.resetFields();
            setShowPasswordForm(false);
            message.success(t('success'));
        } catch (error: any) {
            try {
                const errorString = error.toString().replace('Error: ', '');
                const parsedError = JSON.parse(errorString);
                message.error(parsedError[0]?.message || t('error'));
            } catch (parseError) {
                console.error('Failed to parse error:', parseError);
                message.error(t('error'));
            }
        }
    };

    const handleEmailChange = async (values: EmailFormValues) => {
        try {
            await changeEmail({
                password: values.currentPassword,
                email: values.newEmail,
                oldEmail: values.oldEmail,
            });
            emailForm.resetFields();
            setShowEmailForm(false);
            message.success(t('success'));
        } catch (error: any) {
            try {
                const errorString = error.toString().replace('Error: ', '');
                const parsedError = JSON.parse(errorString);
                message.error(parsedError[0]?.message || t('error'));
            } catch (parseError) {
                console.error('Failed to parse error:', parseError);
                message.error(t('error'));
            }
        }
    };

    const filteredCompanies = companies.filter((company) =>
        company.name.toLowerCase().includes(searchCompany.toLowerCase()),
    );

    const passwordRules = [
        { required: true, message: t('required') },
        {
            validator: (_: any, value: string) => {
                if (!value) return Promise.resolve();
                if (value.length < 8) return Promise.reject(new Error(t('errLeastChars')));
                if (!/[A-Z]/.test(value)) return Promise.reject(new Error(t('errCapitalLetter')));
                if (!/[a-z]/.test(value)) return Promise.reject(new Error(t('errSmallLetter')));
                if (!/[^A-Za-z0-9]/.test(value))
                    return Promise.reject(new Error(t('errContainSymbol')));
                return Promise.resolve();
            },
        },
    ];

    const isCommunicationChanged = () => {
        const currentValues = form.getFieldsValue();
        const currentMethods = communicationMethod.filter((m) => m !== 'none');
        const originalMethods = originalCommunicationMethod.filter((m) => m !== 'none');

        if (JSON.stringify(currentMethods) !== JSON.stringify(originalMethods)) {
            console.log('Methods changed:', { currentMethods, originalMethods });
            return true;
        }

        for (const method of currentMethods) {
            const currentValue = (currentValues[method] || '').replace(/[^0-9]/g, '');
            const originalValue = (originalCommunicationValues[method] || '').replace(
                /[^0-9]/g,
                '',
            );

            console.log('Comparing values for', method, {
                current: currentValue,
                original: originalValue,
                rawCurrent: currentValues[method],
                rawOriginal: originalCommunicationValues[method],
            });

            if (currentValue !== originalValue) {
                return true;
            }
        }

        for (const method of ['sms', 'viber', 'whatsapp']) {
            if (currentMethods.includes(method.toLowerCase())) {
                const originalCode = originalPhoneCountryCodes[method];
                const currentCode = phoneCountryCodes[method];

                console.log('Comparing country codes for', method, {
                    current: currentCode,
                    original: originalCode,
                });

                if (originalCode !== currentCode) {
                    return true;
                }
            }
        }

        return false;
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('profileSettings')}</Heading>

            {isSmallScreen ? (
                <Title className="my-6 fw-600" level={5}>
                    {t('profileTitle')}
                </Title>
            ) : (
                <CustomTitle title={t('profileTitle')} />
            )}

            <Form form={form} layout="vertical">
                <div>
                    <div className="mb-16">
                        <Typography.Text strong>{t('profileHeading1')}</Typography.Text>
                    </div>

                    <Text>{t('profileHeading1Desc')}</Text>

                    <Form.Item className="mt-8">
                        <Radio.Group
                            value={isPrivate}
                            onChange={(e) => {
                                const newValue = Number(e.target.value);
                                setIsPrivate(newValue);
                                changeProfilePrivancySettings({ isPrivate: newValue });
                                message.success(t('success'));
                            }}
                        >
                            <Space>
                                <Radio value={0}>{t('public')}</Radio>
                                <Radio value={1}>{t('private')}</Radio>
                            </Space>
                        </Radio.Group>
                    </Form.Item>
                </div>

                <div className="mb-16">
                    <div className={styles.hideActivelyBlock}>
                        <Text strong className="mb-10 d-block">
                            {t('profileHeading2')}
                        </Text>
                        <Button
                            type="link"
                            icon={<EditOutlined />}
                            onClick={handleCompanyModalOpen}
                            className={styles.activelyButton}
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
                            <Text className="fs-14" type="secondary">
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
                        <Checkbox.Group
                            className="mt-8 mb-20 pb-10"
                            value={communicationMethod}
                            onChange={(values) => {
                                let updated = values as CommunicationMethodType[];
                                if (updated.includes('none') && updated.length > 1) {
                                    if (!communicationMethod.includes('none')) {
                                        updated = ['none'];
                                    } else {
                                        updated = updated.filter((v) => v !== 'none');
                                    }
                                }
                                setCommunicationMethod(updated);
                            }}
                            options={[
                                { label: t('email'), value: 'email' },
                                { label: 'SMS', value: 'SMS' },
                                { label: 'Viber', value: 'viber' },
                                { label: 'WhatsApp', value: 'WhatsApp' },
                                // { label: 'Telegram', value: 'telegram' },
                                { label: t('noCommunication'), value: 'none' },
                            ]}
                        />

                        {communicationMethod
                            .filter((method) => method !== 'none')
                            .map((method) => (
                                <div className={styles.communicationBlock} key={method}>
                                    <div className={styles.minWidthLabel}>
                                        {method === 'email'
                                            ? t('email')
                                            : method.charAt(0).toUpperCase() + method.slice(1)}
                                    </div>
                                    <div className={styles.communicationInputWrapper}>
                                        <Form.Item
                                            name={method}
                                            validateTrigger={['onChange', 'onBlur']}
                                            rules={[
                                                { required: true, message: t('required') },
                                                ...(method === 'email'
                                                    ? [
                                                          {
                                                              ...emailValidationRule,
                                                              message: t('validEmail'),
                                                          },
                                                      ]
                                                    : [
                                                          {
                                                              ...phoneValidationRule(
                                                                  phoneCountryCodes[method] || 'AM',
                                                              ),
                                                              message: t('validPhone'),
                                                          },
                                                      ]),
                                            ]}
                                        >
                                            {method === 'email' ? (
                                                <Input className={styles.minWidthInput} />
                                            ) : (
                                                <PhoneInput
                                                    className={styles.minWidthInput}
                                                    countryCode={phoneCountryCodes[method] || 'AM'}
                                                    onCountryChange={(countryCode) => {
                                                        setPhoneCountryCodes((prev) => ({
                                                            ...prev,
                                                            [method]: countryCode,
                                                        }));
                                                    }}
                                                />
                                            )}
                                        </Form.Item>
                                    </div>
                                </div>
                            ))}
                    </Form.Item>

                    <div className={styles.positionRight}>
                        <Button
                            className="mb-10"
                            type="primary"
                            onClick={handleSaveCommunications}
                            disabled={!isCommunicationChanged()}
                        >
                            {t('save')}
                        </Button>
                    </div>
                </div>

                <Text className="d-block mb-10" strong>
                    {t('profileHeading4')}
                </Text>
                <Text className="d-block mb-10">{t('profileHeading4Desc')}</Text>
                <Form.Item>
                    <Space direction="vertical">
                        <Radio.Group
                            value={preferredLanguage}
                            onChange={(e) => {
                                const newValue = e.target.value;
                                setPreferredLanguage(newValue);
                            }}
                            options={[
                                { label: t('english'), value: '1' },
                                { label: t('armenian'), value: '3' },
                                { label: t('russian'), value: '2' },
                            ]}
                        />
                    </Space>
                </Form.Item>

                <div className={styles.positionRight}>
                    <Button
                        onClick={() => {
                            changeCommunicationLanguage({ langId: Number(preferredLanguage) });
                            message.success(t('success'));
                            setOriginalLanguage(preferredLanguage);
                        }}
                        disabled={preferredLanguage === originalLanguage}
                        type="primary"
                        className="mb-10"
                    >
                        {t('save')}
                    </Button>
                </div>
            </Form>

            {isSmallScreen ? (
                <Title className="my-6 fw-600" level={5}>
                    {t('confidentialTitle')}
                </Title>
            ) : (
                <CustomTitle title={t('confidentialTitle')} />
            )}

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
                        name="currentPassword"
                        label={t('currentPassword')}
                        rules={[{ required: true, message: t('required') }]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item name="newPassword" label={t('newPassword')} rules={passwordRules}>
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
                                    return Promise.reject(new Error(t('passwordDoNotMatch')));
                                },
                            }),
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Space>
                                <Button onClick={() => setShowPasswordForm(false)}>
                                    {t('cancel')}
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    {t('save')}
                                </Button>
                            </Space>
                        </div>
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
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        name="oldEmail"
                        label={t('oldEmail')}
                        rules={[
                            { required: true, message: t('required') },
                            { type: 'email', message: t('validEmail') },
                        ]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="newEmail"
                        label={t('newEmail')}
                        rules={[
                            { required: true, message: t('required') },
                            { type: 'email', message: t('validEmail') },
                        ]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Space>
                                <Button onClick={() => setShowEmailForm(false)}>
                                    {t('cancel')}
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    {t('save')}
                                </Button>
                            </Space>
                        </div>
                    </Form.Item>
                </Form>
            )}

            <Text className="d-block mb-10" strong>
                {t('profileHeading8')}
            </Text>
            <Text className="d-flex mb-10" style={{ alignItems: 'start' }}>
                <img
                    className={styles.exclamation}
                    src={Images.exclamationCircleOutlined}
                    alt="exclamationCircleOutlined"
                />
                {t('profileHeading8Desc')}
            </Text>
            <Button danger className="mb-20" onClick={() => setIsDeactivateModalOpen(true)}>
                {t('deactivate')}
            </Button>

            <Modal
                title={t('deactivateProfile')}
                open={isDeactivateModalOpen}
                onCancel={() => setIsDeactivateModalOpen(false)}
                footer={[
                    ...(!isSmallScreen
                        ? [
                              <Button key="cancel" onClick={() => setIsDeactivateModalOpen(false)}>
                                  {t('cancel')}
                              </Button>,
                          ]
                        : []),
                    <Button key="deactivate" type="primary" danger onClick={handleDeactivate}>
                        {t('deactivate')}
                    </Button>,
                ]}
            >
                <p>{t('deactivateDescription')}</p>
                <Form form={deactivateForm} layout="vertical">
                    <Form.Item
                        name="password"
                        label={t('currentPassword')}
                        rules={[{ required: true, message: t('required') }]}
                    >
                        <Input.Password />
                    </Form.Item>
                </Form>
            </Modal>

            <Text className="d-block mb-10" strong>
                {t('profileHeading9')}
            </Text>
            <Text className="d-flex mb-10" style={{ alignItems: 'start' }}>
                <img
                    className={styles.exclamation}
                    src={Images.exclamationCircleOutlined}
                    alt="exclamationCircleOutlined"
                />
                <div dangerouslySetInnerHTML={{ __html: t('profileHeading9Desc') }} />
            </Text>

            <Modal
                title={t('hideActivelySearching')}
                open={isCompanyModalOpen}
                onCancel={handleCompanyModalClose}
                footer={[
                    <Button key="cancel" onClick={handleCompanyModalClose}>
                        {t('cancel')}
                    </Button>,
                    <Button key="hide" type="primary" onClick={handleHide}>
                        {t('hide')}
                    </Button>,
                ]}
            >
                <div className={styles.searchWrapper}>
                    <div className="mb-16">
                        <Text type="secondary">
                            {t('selectedCompanies')}: {tempSelectedCompanies.length}/10
                        </Text>
                    </div>
                    <Input
                        prefix={<SearchOutlined />}
                        placeholder={t('searchCompanies')}
                        value={searchCompany}
                        onChange={(e) => setSearchCompany(e.target.value)}
                        className="mb-16"
                    />
                    <div
                        className={
                            filteredCompanies.length === 0
                                ? `${styles.companiesList} ${styles.emptyCompaniesList}`
                                : styles.companiesList
                        }
                    >
                        {filteredCompanies.length === 0 ? (
                            <div className={styles.emptySearchResult}>
                                <img src={Images.warningOutlined} alt="warningOutlined" />
                                <div>
                                    <Text type="secondary">{t('emptySearchResult')}</Text>
                                </div>
                            </div>
                        ) : (
                            filteredCompanies.map((company) => (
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
                            ))
                        )}
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ProfileSettings;
