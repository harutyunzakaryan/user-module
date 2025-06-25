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
    const steps = [{ title: t('personal') }, { title: t('contact') }, { title: t('supplemental') }];

    const handleNext = async () => {
        try {
            await form.validateFields();
            if (currentStep < steps.length - 1) {
                setCurrentStep(currentStep + 1);
            } else {
                const values = await form.validateFields();
                onSubmit(values);
                setCurrentStep(0);
                form.resetFields();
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
                                <Form.Item name="firstName" label={t('firstName')}>
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="lastName" label={t('lastName')}>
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
