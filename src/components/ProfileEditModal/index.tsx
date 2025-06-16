import React, { useState } from 'react';
import { Modal, Form, Input, Button, Steps, Row, Col, Tooltip, DatePicker, Select, Radio, Checkbox, Cascader,Typography } from '@hkarapetyan/react-component';
import { InfoCircleOutlined } from '@ant-design/icons';
import styles from './ProfileEditModal.module.css';
import { Images } from '../../assets/images';

interface ProfileEditModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (values: any) => void;
}

const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
    isOpen,
    onClose,
    onSubmit
}) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [form] = Form.useForm();
    const [showRepatCode, setShowRepatCode] = useState(false);

    const steps = [
        { title: 'Personal' },
        { title: 'Contact' },
        { title: 'Supplemental' }
    ];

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
                                <Form.Item name="firstName" label="First name">
                                    <Input placeholder="Type..." />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="lastName" label="Last name">
                                    <Input placeholder="Type..." />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item name="headline" label="Headline">
                                    <Input placeholder="Type..." />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item 
                                    name="email" 
                                    label={
                                        <span>
                                            Email 
                                            <Tooltip title="This email will be used for notifications">
                                                <InfoCircleOutlined style={{ marginLeft: 4 }} />
                                            </Tooltip>
                                        </span>
                                    }
                                >
                                    <Input placeholder="Type..." />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16} align="middle" className='mb-16'>
                        <Col span={12}>
                                <Form.Item name="phone" label="Phone number">
                                    <Input placeholder="Type..." />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="hidePhoneFromCV" valuePropName="checked" noStyle>
                                    <Checkbox>Hide from CV</Checkbox>
                                </Form.Item>
                            </Col>
                        </Row>
                        <div className="social-inputs">
                            <Row gutter={16} align="middle" className='mb-16'>
                                <Col span={12}>
                                <img className="mr-10" src={Images.linkedInOutlined} alt="LinkedIn" />
                                    <Typography.Text>LinkedIn</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="linkedin" noStyle>
                                        <Input placeholder="Enter your LinkedIn URL" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className='mb-16'>
                                <Col span={12}>
                                <img className="mr-10" src={Images.behanceOutlined} alt="LinkedIn" />
                                    <Typography.Text>Behance</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="behance" noStyle>
                                        <Input placeholder="Enter your Behance URL" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className='mb-16'>
                                <Col span={12}>
                                <img className="mr-10" src={Images.dribbbleOutlined} alt="LinkedIn" />
                                    <Typography.Text>Dribbble</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="dribbble" noStyle>
                                        <Input placeholder="Enter your Dribbble URL" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className='mb-16'>
                                <Col span={12}>
                                <img className="mr-10" src={Images.facebookOutlined} alt="Facebook" />
                                    <Typography.Text>Facebook</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="facebook" noStyle>
                                        <Input placeholder="Enter your Facebook URL" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16} align="middle" className='mb-16'>
                                <Col span={12}>
                                <img className="mr-10" src={Images.instagramOutlined} alt="Instagram" />
                                    <Typography.Text>Instagram</Typography.Text>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="instagram" noStyle>
                                        <Input placeholder="Enter your Instagram URL" />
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
                                <Form.Item name="dateOfBirth" label="Date of birth">
                                    <DatePicker placeholder="Select date" style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="jobType" label="Job type">
                                    <Select placeholder="Full time">
                                        <Select.Option value="fullTime">Full time</Select.Option>
                                        <Select.Option value="partTime">Part time</Select.Option>
                                        <Select.Option value="contract">Contract</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item name="hideFromCV" valuePropName="checked">
                            <Checkbox>Hide from CV</Checkbox>
                        </Form.Item>

                        <Form.Item label="When can you start the job?">
                            <Checkbox.Group name="startTime">
                                <Checkbox value="2weeks">in 2 weeks</Checkbox>
                                <Checkbox value="1month">in 1 month</Checkbox>
                                <Checkbox value="moreThan1month">More than 1 months</Checkbox>
                            </Checkbox.Group>
                        </Form.Item>

            

                        <Row gutter={16} align="middle" className='mb-16'>
                            <Col flex="auto">
                                <Typography.Text>Driving license</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="drivingLicense" noStyle>
                                <Checkbox.Group>
                                <Checkbox value="yes">Yes</Checkbox>
                                <Checkbox value="no">No</Checkbox>
                            </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>


                        <Row gutter={16} align="middle" className='mb-16'>
                            <Col flex="auto">
                                <Typography.Text>Ready to relocate to another country/city</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="readyToRelocate" noStyle>
                                <Checkbox.Group>
                                <Checkbox value="yes">Yes</Checkbox>
                                <Checkbox value="no">No</Checkbox>
                            </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16} align="middle" className='mb-16'>
                            <Col flex="auto">
                                <Typography.Text>Ready for business trips</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="readyForBusinessTrips" noStyle>
                                <Checkbox.Group>
                                <Checkbox value="yes">Yes</Checkbox>
                                <Checkbox value="no">No</Checkbox>
                            </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>
                    </div>
                );
            case 2:
                return (
                    <div className={styles.stepContent}>
                        <Form.Item label="Registration address">
                            <Row gutter={16}>
                                <Col span={8}>
                                    <Form.Item name={['registration', 'country']} noStyle>
                                        <Select placeholder="Country" />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['registration', 'city']} noStyle>
                                        <Select placeholder="City" />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['registration', 'address']} noStyle>
                                        <Input placeholder="Address" />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form.Item>

                        <Form.Item label="Residential address">
                            <Row gutter={16}>
                                <Col span={8}>
                                    <Form.Item name={['residential', 'country']} noStyle>
                                        <Select placeholder="Country" />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['residential', 'city']} noStyle>
                                        <Select placeholder="City" />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name={['residential', 'address']} noStyle>
                                        <Input placeholder="Address" />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form.Item>
                        
                        <Row gutter={16} align="middle" className='mb-16'>
                            <Col flex="auto">
                                <Typography.Text>Legal status in Armenia (Passport or residency card)</Typography.Text>
                            </Col>
                            <Col>
                                <Form.Item name="legalStatus" noStyle>
                                    <Checkbox.Group>
                                        <Checkbox value="yes">Yes</Checkbox>
                                        <Checkbox value="no">No</Checkbox>
                                    </Checkbox.Group>
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col span={8}>
                                <Form.Item name="salary" label="Salary">
                                    <Cascader placeholder="Cascader" />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item name="currency" label="Currency">
                                    <Cascader placeholder="Cascader" />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item name="period" label="Period">
                                    <Cascader placeholder="Cascader" />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item name="isRepatApplicant" valuePropName="checked">
                            <Checkbox onChange={(e) => setShowRepatCode(e.target.checked)}>I am a Repat Armenia applicant</Checkbox>
                        </Form.Item>

                        {showRepatCode && (
                            <Form.Item 
                                label={
                                    <span>The Confirmation code provided by <a href="#" className={styles.repatLink}>Repat Armenia</a></span>
                                }
                            >
                                <Input placeholder="Enter the confirmation code" />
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
            title="General Information"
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
                        {currentStep > 0 && (
                            <Button onClick={handleBack}>Back</Button>
                        )}
                        <Button type="primary" onClick={handleNext}>
                            {currentStep === steps.length - 1 ? 'Save' : 'Next'}
                        </Button>
                    </div>
                </div>
            </Form>
        </Modal>
    );
};

export default ProfileEditModal; 