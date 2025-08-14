import React, { useState } from 'react';
import {
    Modal,
    Form,
    Input,
    Button,
    Steps,
    Row,
    Col,
    Tooltip,
    DatePicker,
    Select,
    Checkbox,
    Cascader,
    Typography,
} from '@hkarapetyan/react-component';
import { InfoCircleOutlined } from '@ant-design/icons';
import styles from './ProfileEditModal.module.css';
import { Images } from '../../assets/images';
import { useTranslation } from 'react-i18next';
import { useClientApi } from '../../api/clientApi';
import { message } from '../Message';

interface ProfileEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (values: any) => void;
}

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({ isOpen, onClose, onSubmit }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [form] = Form.useForm();
    const [showRepatCode, setShowRepatCode] = useState(false);
    const { t } = useTranslation();
    const { updatePersonal, updateContact, updateSupplemental } = useClientApi();
    const steps = [{ title: t('personal') }, { title: t('contact') }, { title: t('supplemental') }];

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
                            is_hidden_phone: values.hidePhoneFromCV ? 1 : 0,
                            phone: values.phone,
                            instagram_profile: values.instagram,
                            behance_profile: values.behance,
                            dribbble_profile: values.dribbble,
                            facebook_profile: values.facebook,
                            linkedin_profile: values.linkedin
                        } as any);
                        message.success(t('success'));
                        break;

                    case 1: // Contact
                        await updateContact({
                            date_of_birth: values.dateOfBirth?.format('YYYY-MM-DD'),
                            is_hidden_date_of_birth: values.hideFromCV ? 1 : 0,
                            job_type: values.jobType,
                            can_start: values.startTime?.[0] || null,
                            ready_for_business_trips: values.readyForBusinessTrips?.includes('yes') ? 1 : 0,
                            ready_to_relocate: values.readyToRelocate?.includes('yes') ? 1 : 0,
                            driving_license: values.drivingLicense?.includes('yes') ? 1 : 0
                        } as any);
                        message.success(t('success'));
                        break;

                    case 2: // Supplemental
                        await updateSupplemental({
                            country: values.registration?.country,
                            user_city_id: values.registration?.city,
                            address: values.registration?.address,
                            current_location: values.residential?.country,
                            current_city_id: values.residential?.city,
                            current_address: values.residential?.address,
                            has_armenian_document: values.legalStatus?.includes('yes') ? 1 : 0,
                            is_repat: values.isRepatApplicant ? 1 : 0
                        } as any);
                        message.success(t('success'));
                        break;
                }

                if (currentStep < steps.length - 1) {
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
                                    <Input />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16} align="middle" className="mb-16">
                            <Col span={12}>
                                <Form.Item name="phone" label={t('phoneNumber')}>
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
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
                            <Col span={12}>
                                <Form.Item name="dateOfBirth" label={t('dateOfBirth')}>
                                    <DatePicker style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="jobType" label={t('jobTitle')}>
                                    <Select>
                                        <Select.Option value="1">{t('fullTime')}</Select.Option>
                                        <Select.Option value="2">{t('partTime')}</Select.Option>
                                        <Select.Option value="5">
                                            {t('fixedTermContract')}
                                        </Select.Option>
                                        <Select.Option value="6">{t('other')}</Select.Option>
                                        <Select.Option value="7">{t('tender')}</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item name="hideFromCV" valuePropName="checked">
                            <Checkbox>{t('hideFromCv')}</Checkbox>
                        </Form.Item>

                        <Form.Item label={t('whenCanYouStart')}>
                            <Checkbox.Group name="startTime">
                                <Checkbox value="2weeks">{t('jobOption1')}</Checkbox>
                                <Checkbox value="1month">{t('jobOption2')}</Checkbox>
                                <Checkbox value="moreThan1month">{t('jobOption3')}</Checkbox>
                            </Checkbox.Group>
                        </Form.Item>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('drivingLicense')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="drivingLicense" noStyle>
                                    <Checkbox.Group>
                                        <Checkbox value="yes">{t('yes')}</Checkbox>
                                        <Checkbox value="no">{t('no')}</Checkbox>
                                    </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('readyToRelocate')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="readyToRelocate" noStyle>
                                    <Checkbox.Group>
                                        <Checkbox value="yes">{t('yes')}</Checkbox>
                                        <Checkbox value="no">{t('no')}</Checkbox>
                                    </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16} align="middle" className="mb-16">
                            <Col flex="auto">
                                <Typography.Text>{t('readyForBusiness')}</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="readyForBusinessTrips" noStyle>
                                    <Checkbox.Group>
                                        <Checkbox value="yes">{t('yes')}</Checkbox>
                                        <Checkbox value="no">{t('no')}</Checkbox>
                                    </Checkbox.Group>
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
                                <Col span={8}>
                                    <Form.Item name={['registration', 'country']} noStyle>
                                        <Select placeholder={t('country')} />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['registration', 'city']} noStyle>
                                        <Select placeholder={t('city')} />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['registration', 'address']} noStyle>
                                        <Input placeholder={t('address')} />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form.Item>

                        <Form.Item label={t('residentialAddress')}>
                            <Row gutter={16}>
                                <Col span={8}>
                                    <Form.Item name={['residential', 'country']} noStyle>
                                        <Select placeholder={t('country')} />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['residential', 'city']} noStyle>
                                        <Select placeholder={t('city')} />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['residential', 'address']} noStyle>
                                        <Input placeholder={t('address')} />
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
                                    <Checkbox.Group>
                                        <Checkbox value="yes">{t('yes')}</Checkbox>
                                        <Checkbox value="no">{t('no')}</Checkbox>
                                    </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col span={8}>
                                <Form.Item name="salary" label={t('salary')}>
                                    <Cascader />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item name="currency" label={t('currency')}>
                                    <Cascader />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item name="period" label={t('period')}>
                                    <Cascader />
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
            <div className={styles.stepsContainer}>
                <Steps current={currentStep} items={steps} />
            </div>

            <Form form={form} layout="vertical">
                {renderStepContent()}

                <div className={styles.buttonContainer}>
                    <div className={styles.rightButtons}>
                        {currentStep > 0 && <Button onClick={handleBack}>{t('back')}</Button>}
                        <Button type="primary" onClick={handleNext}>
                            {currentStep === steps.length - 1 ? t('save') : t('next')}
                        </Button>
                    </div>
                </div>
            </Form>
        </Modal>
    );
};

export default ProfileEditModal;
