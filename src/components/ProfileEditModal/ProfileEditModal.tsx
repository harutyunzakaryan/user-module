import React, { useState } from 'react';
import { Modal, Form, Input, Button, Steps, Row, Col, Tooltip, DatePicker, Select, Radio, Checkbox, Cascader,Typography } from '@hkarapetyan/react-component';
import { InfoCircleOutlined } from '@ant-design/icons';
import styles from './ProfileEditModal.module.css';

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
                        <Form.Item name="phone" label="Phone number">
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <div className={styles.socialLinks}>
                            <Typography.Text>Social media links</Typography.Text>
                            <div className={styles.socialIcons}>
                                <span>Be</span>
                                <span>Dr</span>
                                <span>In</span>
                                <span>Fb</span>
                            </div>
                        </div>
                        <Form.Item name="behance" label="Behance">
                            <Input placeholder="https://www.behance.net/" />
                        </Form.Item>
                        <Form.Item name="dribbble" label="Dribbble">
                            <Input placeholder="https://www.dribbble.net/" />
                        </Form.Item>
                        <Form.Item name="linkedin" label="LinkedIn">
                            <Input placeholder="Paste the link" />
                        </Form.Item>
                        <Form.Item name="facebook" label="Facebook">
                            <Input placeholder="Paste the link" />
                        </Form.Item>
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
                            <Radio.Group name="startTime">
                                <Radio value="2weeks">in 2 weeks</Radio>
                                <Radio value="1month">in 1 month</Radio>
                                <Radio value="moreThan1month">More than 1 months</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item name="drivingLicense" label="Driving license">
                            <Radio.Group>
                                <Radio value="yes">Yes</Radio>
                                <Radio value="no">No</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item name="readyToRelocate" label="Ready to relocate to another country/city">
                            <Radio.Group>
                                <Radio value="yes">Yes</Radio>
                                <Radio value="no">No</Radio>
                            </Radio.Group>
                        </Form.Item>

                        <Form.Item name="readyForBusinessTrips" label="Ready for business trips">
                            <Radio.Group>
                                <Radio value="yes">Yes</Radio>
                                <Radio value="no">No</Radio>
                            </Radio.Group>
                        </Form.Item>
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

                        <Form.Item name="legalStatus" label="Legal status in Armenia (Passport or residency card)">
                            <Radio.Group>
                                <Radio value="yes">Yes</Radio>
                                <Radio value="no">No</Radio>
                            </Radio.Group>
                        </Form.Item>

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
                            <Checkbox>I am a Repat Armenia applicant</Checkbox>
                        </Form.Item>

                        <Form.Item label={
                            <span>The Confirmation code provided by <a href="#" className={styles.repatLink}>Repat Armenia</a></span>
                        }>
                            <Input placeholder="Enter the confirmation code" />
                        </Form.Item>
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