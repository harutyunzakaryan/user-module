import React, { useState, useEffect } from 'react';
import {
    Modal,
    Form,
    Input,
    Button,
    Steps,
    Row,
    Col,
    Checkbox,
    Typography,
    Cascader,
    Space,
    Select,
    DatePicker,
    Radio,
    Tooltip,

} from '@hkarapetyan/react-component';
import { InfoCircleOutlined } from '@ant-design/icons';
import styles from './ProfileEditModal.module.css';
import { Images } from '../../assets/images';
import { useTranslation } from 'react-i18next';
import { useClientApi } from '../../api/clientApi';
import { useAppDispatch } from '../../store/hooks';
import { loadUser } from '../../store/slices/authSlice';
import message from '../../components/Message';
import dayjs from 'dayjs';
import PhoneInput from '../PhoneInput';
import {
    CountryCode,
    extractCountryFromPhone,
    getCountryCallingCode,
    phoneValidationRule,
} from '../../utils/validation';

interface ProfileEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (values: any) => void;
    initialStep?: number;
    user?: any;
    singleCaseMode?: boolean;
}

const CURRENCY_MAP: { [key: string]: number } = {
    'AMD': 4,
    'RUB': 3,
    'USD': 2,
    'EUR': 1,
};

const JOB_TYPE_MAP: { [key: string]: number } = {
    'fullTime': 1,
    'partTime': 2,
    'fixedTermContract': 5,
    'other': 6,
    'tender': 7,
};

const CAN_START_MAP: { [key: string]: number } = {
    'jobOption1': 1,
    'jobOption2': 3,
    'jobOption3': 4,
};

const PERIOD_MAP: { [key: string]: number } = {
    'aMonth': 1,
    'aYear': 2,
    'anHour': 3,
    'aDay': 4,
    'aWeek': 5,
};

const LEGAL_STATUS_MAP: { [key: string]: number } = {
    'yes': 1,
    'no': 0,
};

const YES_NO_MAP: { [key: string]: number } = {
    'yes': 1,
    'no': 0,
};

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    initialStep = 0,
    user,
    singleCaseMode = false,
}) => {
    const [currentStep, setCurrentStep] = useState(initialStep);
    const [form] = Form.useForm();
    const [showRepatCode, setShowRepatCode] = useState(false);
    const [phoneCountryCode, setPhoneCountryCode] = useState<CountryCode>('AM');
    const [countries, setCountries] = useState<
        Array<{ value: number; label: string; iso: string }>
    >([]);
    const [registrationCities, setRegistrationCities] = useState<
        Array<{ value: number; label: string }>
    >([]);
    const [residentialCities, setResidentialCities] = useState<
        Array<{ value: number; label: string }>
    >([]);
    const [selectedCountryId, setSelectedCountryId] = useState<number | null>(null);
    const { t, i18n } = useTranslation();
    const { updatePersonal, updateContact, updateSupplemental, getCountries, getCities } =
        useClientApi();
    const dispatch = useAppDispatch();
    const steps = [{ title: t('personal') }, { title: t('contact') }, { title: t('supplemental') }];

    // Get current language for localized titles
    const currentLanguage = i18n.language;

    // Load countries from API on component mount
    useEffect(() => {
        const loadCountries = async () => {
            try {
                const response: any = await getCountries();

                let countriesData: any = response;
                if (response && response.data) {
                    countriesData = response.data;
                } else if (response && response.countries) {
                    countriesData = response.countries;
                }

                if (countriesData && Array.isArray(countriesData)) {
                    const countryOptions = countriesData
                        .filter(
                            (country: any) =>
                                country.title &&
                                typeof country.title === 'object' &&
                                country.title[currentLanguage],
                        )
                        .map((country: any) => ({
                            value: country.id,
                            label: country.title[currentLanguage] || country.title.en, // Use current language, fallback to English
                            iso: country.iso,
                        }));
                    setCountries(countryOptions);
                }
            } catch (error) {
                console.error('Failed to load countries:', error);
            }
        };
        loadCountries();
    }, [currentLanguage]); // Re-run when language changes

    // Load cities when country is selected
    const handleCountryChange = async (
        countryId: number,
        fieldName: 'registration' | 'residential',
        preselectCityId?: number,
    ) => {
        setSelectedCountryId(countryId);

        // Clear the current field's city and options before loading new ones
        if (fieldName === 'registration') {
            form.setFieldsValue({ registration: { city: undefined } });
            setRegistrationCities([]);
        } else {
            form.setFieldsValue({ residential: { city: undefined } });
            setResidentialCities([]);
        }

        try {
            const citiesData = await getCities(countryId);
            if (citiesData && Array.isArray(citiesData)) {
                const cityOptions = citiesData
                    .filter(
                        (city: any) =>
                            city.title &&
                            typeof city.title === 'object' &&
                            city.title[currentLanguage],
                    )
                    .map((city: any) => ({
                        value: city.id,
                        label: city.title[currentLanguage] || city.title.en, // Use current language, fallback to English
                    }));

                if (fieldName === 'registration') {
                    setRegistrationCities(cityOptions);
                    if (preselectCityId != null) {
                        form.setFieldsValue({ registration: { city: Number(preselectCityId) } });
                    }
                } else {
                    setResidentialCities(cityOptions);
                    if (preselectCityId != null) {
                        form.setFieldsValue({ residential: { city: Number(preselectCityId) } });
                    }
                }
            }
        } catch (error) {
            console.error('Failed to load cities:', error);
            if (fieldName === 'registration') {
                setRegistrationCities([]);
            } else {
                setResidentialCities([]);
            }
        }
    };

    // Helper function to format phone with country code
    const formatPhoneWithCountryCode = (phone: string, countryCode: CountryCode): string => {
        if (!phone) return '';
        const callingCode = getCountryCallingCode(countryCode);
        return `+${callingCode}${phone.replace(/[^0-9]/g, '')}`;
    };

    useEffect(() => {
        if (isOpen) {
            setCurrentStep(initialStep);
            if (user) {
                populateFormWithUserData();
            }
        }
    }, [isOpen, initialStep, user]);

    const populateFormWithUserData = () => {
        if (!user) return;

        const formData: any = {};

        formData.headline = user.headline || '';
        formData.firstName = user.first_name || '';
        formData.lastName = user.last_name || '';
        formData.hidePhoneFromCV = user.is_hidden_phone === 1; // Convert 1 to true, 0 to false
        formData.phone = user.phone || '';
        formData.email = user.email || '';

        // Extract country code from phone number if it exists
        if (user.phone) {
            const extractedCountry = extractCountryFromPhone(user.phone);
            if (extractedCountry) {
                setPhoneCountryCode(extractedCountry as CountryCode);
            }
        }

        formData.instagram = user.instagram_profile || '';
        formData.behance = user.behance_profile || '';
        formData.dribbble = user.dribbble_profile || '';
        formData.facebook = user.facebook_profile || '';
        formData.linkedin = user.linkedin_profile || '';

        formData.dateOfBirth = user.date_of_birth ? dayjs(user.date_of_birth) : null;
        formData.hideFromCV = user.is_hidden_date_of_birth === 1; // Convert 1 to true, 0 to false
        formData.jobType = Object.keys(JOB_TYPE_MAP).find(key => JOB_TYPE_MAP[key] === user.job_type) || '';
        formData.can_start = typeof user.can_start === 'number' ? user.can_start : null;
        formData.readyForBusinessTrips = Object.keys(YES_NO_MAP).find(key => YES_NO_MAP[key] === user.ready_for_business_trips) || '';
        formData.readyToRelocate = Object.keys(YES_NO_MAP).find(key => YES_NO_MAP[key] === user.ready_to_relocate) || '';
        formData.drivingLicense = Object.keys(YES_NO_MAP).find(key => YES_NO_MAP[key] === user.driving_license) || '';

        formData.registration = {
            country: user.country != null ? Number(user.country) : undefined,
            city: undefined,
            address: user.address || '',
        };
        formData.residential = {
            country: user.current_location != null ? Number(user.current_location) : undefined,
            city: undefined,
            address: user.current_address || '',
        };
        formData.legalStatus = Object.keys(LEGAL_STATUS_MAP).find(key => LEGAL_STATUS_MAP[key] === user.has_armenian_document) || '';
        formData.isRepatApplicant = user.is_repat === 1;
        formData.salary = user.salary || '';
        formData.currency = Object.keys(CURRENCY_MAP).find(key => CURRENCY_MAP[key] === user.salary_currency) || '';
        formData.period = Object.keys(PERIOD_MAP).find(key => PERIOD_MAP[key] === user.salary_period) || '';

        form.setFieldsValue(formData);

        // Load cities if country is already selected
        if (user.country != null) {
            handleCountryChange(Number(user.country), 'registration',
                user.user_city_id != null ? Number(user.user_city_id) : undefined,
            );
        }
        if (user.current_location != null) {
            handleCountryChange(Number(user.current_location), 'residential',
                user.current_city_id != null ? Number(user.current_city_id) : undefined,
            );
        }
    };

    const handleNext = async () => {
        try {
            const values = await form.validateFields();

            try {
                switch (currentStep) {
                    case 0: // Personal
                        await updatePersonal({
                            headline: values.headline,
                            first_name: values.firstName,
                            last_name: values.lastName,
                            
                            is_hidden_phone: values.hidePhoneFromCV ? 1 : 0, // Convert boolean to 1 or 0
                            phone: formatPhoneWithCountryCode(values.phone, phoneCountryCode),
                            instagram_profile: values.instagram,
                            behance_profile: values.behance,
                            dribbble_profile: values.dribbble,
                            facebook_profile: values.facebook,
                            linkedin_profile: values.linkedin,
                        } as any);
                        message.success(t('success'));
                        dispatch(loadUser());
                        break;

                    case 1: // Contact
                        await updateContact({
                            date_of_birth: values.dateOfBirth?.format('YYYY-MM-DD'),
                            is_hidden_date_of_birth: values.hideFromCV ? 1 : 0, // Convert boolean to 1 or 0
                            job_type: JOB_TYPE_MAP[values.jobType] || null,
                            can_start: typeof values.can_start === 'number' ? values.can_start : null,
                            ready_for_business_trips: values.readyForBusinessTrips ? YES_NO_MAP[values.readyForBusinessTrips] : null,
                            ready_to_relocate: values.readyToRelocate ? YES_NO_MAP[values.readyToRelocate] : null,
                            driving_license: values.drivingLicense ? YES_NO_MAP[values.drivingLicense] : null,
                        } as any);
                        message.success(t('success'));
                        dispatch(loadUser());
                        break;

                    case 2: // Supplemental
                        await updateSupplemental({
                            country: values.registration?.country,
                            user_city_id: values.registration?.city,
                            address: values.registration?.address,
                            current_location: values.residential?.country,
                            current_city_id: values.residential?.city,
                            current_address: values.residential?.address,
                            has_armenian_document: values.legalStatus ? LEGAL_STATUS_MAP[values.legalStatus] : null,
                            is_repat: values.isRepatApplicant ? 1 : 0,
                            salary: values.salary,
                            currency: CURRENCY_MAP[values.currency] || null,
                            period: PERIOD_MAP[values.period] || null,
                        } as any);
                        message.success(t('success'));
                        dispatch(loadUser());
                        break;
                }

                if (singleCaseMode) {
                    onClose();
                    form.resetFields();
                } else if (currentStep < steps.length - 1) {
                    setCurrentStep(currentStep + 1);
                } else {
                    onClose();
                    form.resetFields();
                }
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
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const handleBack = () => {
        setCurrentStep(currentStep - 1);
    };

    const handleSave = async () => {
        await handleNext();
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className={styles.stepContent}>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    name="firstName"
                                    label={t('firstName')}
                                    rules={[{ required: true, message: t('required') }]}
                                >
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item
                                    name="lastName"
                                    label={t('lastName')}
                                    rules={[{ required: true, message: t('required') }]}
                                >
                                    <Input />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item name="headline" label={t('headline')}>
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item
                                    name="email"
                                    label={
                                        <span>
                                            {t('email')}
                                            <Tooltip title={t('emailTooltip')}>
                                                <InfoCircleOutlined style={{ marginLeft: 4 }} />
                                            </Tooltip>
                                        </span>
                                    }
                                >
                                    <Input disabled />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16} align="middle" className="mb-16">
                            <Col span={14} xs={24}>
                                <Form.Item
                                    name="phone"
                                    label={t('phoneNumber')}
                                    rules={[
                                        {
                                            required: true,
                                            message: t('required'),
                                        },
                                        phoneValidationRule(phoneCountryCode, t),
                                    ]}
                                >
                                    <PhoneInput
                                        countryCode={phoneCountryCode}
                                        onCountryChange={(newCode) => setPhoneCountryCode(newCode)}
                                        placeholder={t('enterPhoneNumber')}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={10} xs={24}>
                                <Form.Item name="hidePhoneFromCV" valuePropName="checked" noStyle>
                                    <Checkbox>{t('hideFromCv')}</Checkbox>
                                </Form.Item>
                            </Col>
                        </Row>
                        <div className="social-inputs">
                            <Row gutter={16} align="middle" className="mb-16">
                                <Col span={12}>
                                    <img
                                        className="mr-10"
                                        src={Images.linkedInOutlined}
                                        alt="LinkedIn"
                                    />
                                    <Typography.Text>LinkedIn</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="linkedin" noStyle>
                                        <Input />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className="mb-16">
                                <Col span={12}>
                                    <img
                                        className="mr-10"
                                        src={Images.behanceOutlined}
                                        alt="LinkedIn"
                                    />
                                    <Typography.Text>Behance</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="behance" noStyle>
                                        <Input />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className="mb-16">
                                <Col span={12}>
                                    <img
                                        className="mr-10"
                                        src={Images.dribbbleOutlined}
                                        alt="LinkedIn"
                                    />
                                    <Typography.Text>Dribbble</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="dribbble" noStyle>
                                        <Input />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className="mb-16">
                                <Col span={12}>
                                    <img
                                        className="mr-10"
                                        src={Images.facebookOutlined}
                                        alt="Facebook"
                                    />
                                    <Typography.Text>Facebook</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="facebook" noStyle>
                                        <Input />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className="mb-16">
                                <Col span={12}>
                                    <img
                                        className="mr-10"
                                        src={Images.instagramOutlined}
                                        alt="Instagram"
                                    />
                                    <Typography.Text>Instagram</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="instagram" noStyle>
                                        <Input />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </div>
                    </div>
                );
            case 1:
                return (
                    <div className={styles.stepContent}>
                        <Row gutter={16}>
                            <Col span={12} sm={12} xs={24}>
                                <Form.Item name="dateOfBirth" label={t('dateOfBirth')}>
                                    <DatePicker style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                            <Col span={12} sm={12} xs={24}>
                                <Form.Item name="jobType" label={t('jobTitle')}>
                                    <Select>
                                        {Object.entries(JOB_TYPE_MAP).map(([key, value]) => (
                                            <Select.Option key={key} value={key}>
                                                {t(key)}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>

                        <div className='mb-10'>
                        <Form.Item name="hideFromCV" valuePropName="checked" noStyle>
                            <Checkbox>{t('hideFromCv')}</Checkbox>
                        </Form.Item>
                        </div>
                    

                        <Form.Item name="can_start" label={t('whenCanYouStart')}>
                            <Radio.Group>
                                {Object.entries(CAN_START_MAP).map(([key, value]) => (
                                    <Radio key={key} value={value}>
                                        {t(key)}
                                    </Radio>
                                ))}
                            </Radio.Group>
                        </Form.Item>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('drivingLicense')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="drivingLicense" noStyle>
                                    <Radio.Group>
                                        {Object.entries(YES_NO_MAP).map(([key, value]) => (
                                            <Radio key={key} value={key}>
                                                {t(key)}
                                            </Radio>
                                        ))}
                                    </Radio.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('readyToRelocate')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="readyToRelocate" noStyle>
                                    <Radio.Group>
                                        {Object.entries(YES_NO_MAP).map(([key, value]) => (
                                            <Radio key={key} value={key}>
                                                {t(key)}
                                            </Radio>
                                        ))}
                                    </Radio.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('readyForBusiness')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="readyForBusinessTrips" noStyle>
                                    <Radio.Group>
                                        {Object.entries(YES_NO_MAP).map(([key, value]) => (
                                            <Radio key={key} value={key}>
                                                {t(key)}
                                            </Radio>
                                        ))}
                                    </Radio.Group>
                                </Form.Item>
                            </Col>
                        </Row>
                    </div>
                );
            case 2:
                return (
                    <div className={styles.stepContent}>
                        <Form.Item label={t('registrationAddress')}>
                            <Row gutter={16}>
                                <Col span={8} sm={8} xs={24}>
                                    <Form.Item name={['registration', 'country']} noStyle>
                                        <Select
                                            className="mb-6"
                                            placeholder={t('country')}
                                            options={countries}
                                            onChange={(value) =>
                                                handleCountryChange(value, 'registration')
                                            }
                                            showSearch
                                            filterOption={(input, option) =>
                                                (option?.label ?? '')
                                                    .toLowerCase()
                                                    .includes(input.toLowerCase())
                                            }
                                            notFoundContent={t('noData')}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={8} sm={8} xs={24}>
                                    <Form.Item name={['registration', 'city']} noStyle>
                                        <Select
                                            className="mb-6"
                                            placeholder={t('city')}
                                            options={registrationCities}
                                            showSearch
                                            filterOption={(input, option) =>
                                                (option?.label ?? '')
                                                    .toLowerCase()
                                                    .includes(input.toLowerCase())
                                            }
                                            notFoundContent={t('noData')}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={8} sm={8} xs={24}>
                                    <Form.Item name={['registration', 'address']} noStyle>
                                        <Input className="mb-6" placeholder={t('address')} />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form.Item>

                        <Form.Item label={t('residentialAddress')}>
                            <Row gutter={16}>
                                <Col span={8} sm={8} xs={24}>
                                    <Form.Item name={['residential', 'country']} noStyle>
                                        <Select
                                            className="mb-6"
                                            placeholder={t('country')}
                                            options={countries}
                                            onChange={(value) =>
                                                handleCountryChange(value, 'residential')
                                            }
                                            showSearch
                                            filterOption={(input, option) =>
                                                (option?.label ?? '')
                                                    .toLowerCase()
                                                    .includes(input.toLowerCase())
                                            }
                                            notFoundContent={t('noData')}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={8} sm={8} xs={24}>
                                    <Form.Item name={['residential', 'city']} noStyle>
                                        <Select
                                            className="mb-6"
                                            placeholder={t('city')}
                                            options={residentialCities}
                                            showSearch
                                            filterOption={(input, option) =>
                                                (option?.label ?? '')
                                                    .toLowerCase()
                                                    .includes(input.toLowerCase())
                                            }
                                            notFoundContent={t('noData')}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={8} sm={8} xs={24}>
                                    <Form.Item name={['residential', 'address']} noStyle>
                                        <Input className="mb-6" placeholder={t('address')} />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form.Item>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('legalStatus')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="legalStatus" noStyle>
                                    <Radio.Group>
                                        {Object.entries(LEGAL_STATUS_MAP).map(([key, value]) => (
                                            <Radio key={key} value={key}>
                                                {t(key)}
                                            </Radio>
                                        ))}
                                    </Radio.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col span={8} sm={8} xs={24}>
                                <Form.Item name="salary" label={t('salary')}>
                                    <Input type="number" placeholder={t('salary')} />
                                </Form.Item>
                            </Col>
                            <Col span={8} sm={8} xs={24}>
                                <Form.Item name="currency" label={t('currency')}>
                                    <Select placeholder={t('currency')}>
                                        <Select.Option value="">{t('currency')}</Select.Option>
                                        {Object.entries(CURRENCY_MAP).map(([key, value]) => (
                                            <Select.Option key={key} value={key}>
                                                {key}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={8} sm={8} xs={24}>
                                <Form.Item name="period" label={t('period')}>
                                    <Select placeholder={t('period')}>
                                        <Select.Option value="">{t('period')}</Select.Option>
                                        {Object.entries(PERIOD_MAP).map(([key, value]) => (
                                            <Select.Option key={key} value={key}>
                                                {t(key)}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item name="isRepatApplicant" valuePropName="checked">
                            <Checkbox onChange={(e) => setShowRepatCode(e.target.checked)}>
                                {t('repatText')}
                            </Checkbox>
                        </Form.Item>

                        {showRepatCode && (
                            <Form.Item
                                label={
                                    <span>
                                        {t('repatTitle')}
                                        <a href="#" className={styles.repatLink}>
                                            {t('repatArmenia')}
                                        </a>
                                    </span>
                                }
                            >
                                <Input placeholder={t('enterCode')} />
                            </Form.Item>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <Modal
            title={t('generalInformation')}
            open={isOpen}
            onCancel={onClose}
            footer={null}
            width={600}
            className={styles.modal}
        >
            {!singleCaseMode && (
                <div className={styles.stepsContainer}>
                    <Steps current={currentStep} items={steps} />
                </div>
            )}

            <Form form={form} layout="vertical">
                {renderStepContent()}

                <div className={styles.buttonContainer}>
                    <div className={styles.rightButtons}>
                        {!singleCaseMode && currentStep > 0 && (
                            <Button onClick={handleBack}>{t('back')}</Button>
                        )}
                        <Button type="primary" onClick={handleSave}>
                            {t('save')}
                        </Button>
                    </div>
                </div>
            </Form>
        </Modal>
    );
};

export default ProfileEditModal;
