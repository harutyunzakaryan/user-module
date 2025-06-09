import React, { useState } from 'react';
import {
    Typography,
    Button,
    Card,
    Progress,
    Row,
    Col,
    theme,
    Form,
    Input,
    DatePicker,
    Rate,
    Select,
    Upload,
    Dropdown,
    Switch,
    Tooltip,
    Space,
} from '@hkarapetyan/react-component';
import {
    UploadOutlined,
    DownOutlined,
    ShareAltOutlined,
    DownloadOutlined,
    EyeOutlined,
    InfoCircleOutlined,
} from '@ant-design/icons';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import ProfileEditModal from '../../components/ProfileEditModal/ProfileEditModal';
import CustomTitle from '../../components/customTitle/CustomTitle';
import styles from './CreateCV.module.css';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';

const CV_COMPLETENESS_INFO = `What is CV completeness?
CV completeness is defined by information available on your profile. The higher your CV completeness the higher your chances of finding a good job.
Work experience - 25%
Education or Volunteer experience - 25%
Languages - 15%
Skills - 15%
Additional information - 5%
Profile picture - 10%
Interests and Hobbies - 5%`;

const sections = [
    {
        title: 'Summary',
        icon: <img src={Images.solutionOutlined} alt="Work experience" />,
        description:
            'Add a short proffessional introduction by highlighing your most valuable skils and experiences in a few sentences',
        buttonText: 'Add summary',
    },
    {
        title: 'Work experience',
        icon: <img src={Images.goldOutlined} alt="Work experience" />,
        description: 'Add your work experience and significant accomplishments',
        buttonText: 'Add work experience',
    },
    {
        title: 'Education and training',
        icon: <img src={Images.readOutlined} alt="Education and training" />,
        description: 'Add your education and professional training',
        buttonText: 'Add education and training',
    },
    {
        title: 'Volunteer experience',
        icon: <img src={Images.heartOutlined} alt="Volunteer experience" />,
        description: 'Add your volunteer experience',
        buttonText: 'Add volunteer experience',
    },
    {
        title: 'Professional skills',
        icon: <img src={Images.bulbOutlined} alt="Professional skills" />,
        description:
            'Professional skills are the skill set often required in the job or through education and training. Be easy to measure.',
        buttonText: 'Add professional skills',
    },
    {
        title: 'Personal skills',
        icon: <img src={Images.userOutlined} alt="Personal skills" />,
        description:
            "Personal skills are soft skills that characterize a person's attitude with others and harder to quantify",
        buttonText: 'Add personal skills',
    },
    {
        title: 'Languages',
        icon: <img src={Images.globalOutlined} alt="Languages" />,
        description: 'Add levels of language proficiency',
        buttonText: 'Add language levels',
    },
    {
        title: 'Video',
        icon: <img src={Images.videoCameraOutlined} alt="Video" />,
        description: 'Here you can place a link to your Youtube or Vimeo video',
        buttonText: 'Add video',
    },
    {
        title: 'References',
        icon: <img src={Images.booksOutlined} alt="References" />,
        description:
            'Hiring managers prefer candidates with references. Ask a former co-worker, manager, teacher or friend to write a reference for you',
        buttonText: 'Add references',
    },
    {
        title: 'Additional information',
        icon: <img src={Images.infoCircleOutlined} alt="Additional information" />,
        description: 'Add information that you may consider important and may help you get the job',
        buttonText: 'Add information',
    },
    {
        title: 'Interests and hobbies',
        icon: <img src={Images.likeOutlined} alt="Interests and hobbies" />,
        description:
            'Adding hobbies and interests can help provide additional support and personalize your CV',
        buttonText: 'Add interests and hobbies',
    },
];

const CreateCV: React.FC = () => {
    const [expandedSection, setExpandedSection] = useState<string | null>(null);
    const [isActivelySearching, setIsActivelySearching] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [forms] = Form.useForm();
    const { token } = theme.useToken();

    const handleToggleSection = (sectionTitle: string) => {
        setExpandedSection(expandedSection === sectionTitle ? null : sectionTitle);
        forms.resetFields();
    };

    const handleSubmit = (values: any) => {
        console.log(`${expandedSection} values:`, values);
        setExpandedSection(null);
        forms.resetFields();
    };

    const handleCancel = () => {
        setExpandedSection(null);
        forms.resetFields();
    };

    const renderForm = (section: string) => {
        switch (section) {
            case 'Summary':
                return (
                    <Form.Item name="summary" rules={[{ required: true }]}>
                        <Input.TextArea rows={4} placeholder="Text area" />
                    </Form.Item>
                );
            case 'Work experience':
                return (
                    <>
                        <Form.Item name="company" label="Company name" rules={[{ required: true }]}>
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="position" label="Job title" rules={[{ required: true }]}>
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="location" label="Location" rules={[{ required: true }]}>
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="period" label="Date" rules={[{ required: true }]}>
                            <RangePicker style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name="description" label="Job details">
                            <Input.TextArea rows={4} placeholder="Text Area" />
                        </Form.Item>
                    </>
                );
            case 'Education and training':
                return (
                    <>
                        <Form.Item
                            name="institution"
                            label="University/Organization name"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item
                            name="degree"
                            label="Degree/certificate"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="location" label="Location" rules={[{ required: true }]}>
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="period" label="Date" rules={[{ required: true }]}>
                            <RangePicker style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name="description" label="Education Details">
                            <Input.TextArea rows={4} placeholder="Text Area" />
                        </Form.Item>
                    </>
                );
            case 'Volunteer experience':
                return (
                    <>
                        <Form.Item
                            name="Company name"
                            label="Organization"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Type" />
                        </Form.Item>
                        <Form.Item name="role" label="Job Title" rules={[{ required: true }]}>
                            <Input placeholder="Type" />
                        </Form.Item>
                        <Form.Item name="location" label="Location" rules={[{ required: true }]}>
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="period" label="Date" rules={[{ required: true }]}>
                            <RangePicker />
                        </Form.Item>
                        <Form.Item name="description" label="Volunteering Details">
                            <Input.TextArea rows={4} placeholder="Text Area" />
                        </Form.Item>
                    </>
                );
            case 'Professional skills':
            case 'Personal skills':
                return (
                    <>
                        <Form.Item name="skillName" label="Skill Name" rules={[{ required: true }]}>
                            <Input placeholder="Enter skill name" />
                        </Form.Item>
                        <Form.Item
                            name="proficiency"
                            label={
                                section === 'Professional skills'
                                    ? 'Proficiency Level'
                                    : 'Self Assessment'
                            }
                            rules={[{ required: true }]}
                        >
                            <Rate />
                        </Form.Item>
                        <Form.Item name="description" label="Description">
                            <Input.TextArea
                                rows={4}
                                placeholder={
                                    section === 'Professional skills'
                                        ? 'Describe your experience with this skill'
                                        : 'Describe how you demonstrate this skill'
                                }
                            />
                        </Form.Item>
                    </>
                );
            case 'Languages':
                return (
                    <>
                        <Form.Item name="language" label="Language" rules={[{ required: true }]}>
                            <Input placeholder="Enter language" />
                        </Form.Item>
                        <Form.Item
                            name="level"
                            label="Proficiency Level"
                            rules={[{ required: true }]}
                        >
                            <Select placeholder="Select level">
                                <Option value="A1">A1 - Beginner</Option>
                                <Option value="A2">A2 - Elementary</Option>
                                <Option value="B1">B1 - Intermediate</Option>
                                <Option value="B2">B2 - Upper Intermediate</Option>
                                <Option value="C1">C1 - Advanced</Option>
                                <Option value="C2">C2 - Mastery</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item name="certificate" label="Certificate">
                            <Upload>
                                <Button icon={<UploadOutlined />}>Upload Certificate</Button>
                            </Upload>
                        </Form.Item>
                    </>
                );
            case 'Video':
                return (
                    <>
                        <Form.Item
                            name="videoUrl"
                            label="Here you can place a link to your Youtube or Vimeo video. Along with the video, also provide an appropriate description to complete your CV."
                            rules={[
                                { required: true },
                                { type: 'url', message: 'Please enter a valid URL' },
                            ]}
                        >
                            <Input placeholder="Youtube or Vimeo video link" />
                        </Form.Item>
                        <Button>+ Add video</Button>
                    </>
                );
            case 'References':
                return (
                    <>
                        <Text>Add information and contacts about your referrers</Text>
                        <Form.Item
                            name="institution"
                            label="First name"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="degree" label="Last name" rules={[{ required: true }]}>
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item
                            name="location"
                            label="Company name"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item name="period" label="Email" rules={[{ required: true }]}>
                            <RangePicker style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name="period" label="Phone number" rules={[{ required: true }]}>
                            <RangePicker style={{ width: '100%' }} />
                        </Form.Item>
                    </>
                );
            case 'Additional information':
                return (
                    <Form.Item
                        name="additionalInfo"
                        label="Any other useful information that will help you stand out from the crowd and provide more information on your background"
                    >
                        <Input.TextArea rows={4} placeholder="Text Area" />
                    </Form.Item>
                );
            case 'Interests and hobbies':
                return (
                    <Form.Item
                        name="hobbies"
                        label="Hobbies and interests represent what you love to do, try to include hobbies and interests that describe you"
                    >
                        <Input.TextArea rows={4} placeholder="Text Area" />
                    </Form.Item>
                );
            default:
                return null;
        }
    };

    const handleProfileAdd = () => {
        setIsProfileModalOpen(true);
    };

    const handleProfileModalClose = () => {
        setIsProfileModalOpen(false);
    };

    const handleProfileSubmit = (values: any) => {
        console.log('Profile values:', values);
        setIsProfileModalOpen(false);
    };

    const addNewCVMenu = {
        items: [
            {
                key: '1',
                label: 'Create New CV',
            },
            {
                key: '2',
                label: 'Import CV',
            },
        ],
    };

    return (
        <div>
            <ProfileCard onAddClick={handleProfileAdd} />

            <ProfileEditModal
                isOpen={isProfileModalOpen}
                onClose={handleProfileModalClose}
                onSubmit={handleProfileSubmit}
            />

            <div className={styles.headerSection}>
                <div className={styles.headerTop}>
                    <div className={styles.activeStatus}>
                        <Switch
                            checked={isActivelySearching}
                            onChange={setIsActivelySearching}
                            style={{ backgroundColor: isActivelySearching ? '#52c41a' : undefined }}
                        />
                        <Text style={{ color: isActivelySearching ? '#52c41a' : undefined }}>
                            Actively Searching
                        </Text>
                    </div>
                    <Dropdown menu={addNewCVMenu} trigger={['click']}>
                        <Button type="text">
                            Add new CV <DownOutlined />
                        </Button>
                    </Dropdown>
                </div>

                <div className={styles.headerBottom}>
                    <div className={styles.progressSection}>
                        <div className={styles.progressRow}>
                            <Text className="fs-12" strong type="secondary">
                                Your resume is filled in
                            </Text>
                            <Progress percent={0} size="small" />
                            <Tooltip title={CV_COMPLETENESS_INFO}>
                                <InfoCircleOutlined className={styles.infoIcon} />
                            </Tooltip>
                        </div>
                    </div>
                    <div className={styles.actionButtons}>
                        <Button size="small" type="text" icon={<ShareAltOutlined />}>
                            <Text>Share CV</Text>
                        </Button>
                        <Button size="small" type="text" icon={<DownloadOutlined />}>
                            Download my CV
                        </Button>
                        <Button size="small" type="text" icon={<EyeOutlined />}>
                            Preview
                        </Button>
                    </div>
                </div>
            </div>

            <Row gutter={[16, 16]} className={styles.sections}>
                {sections.map((section, index) => (
                    <Col xs={24} key={index}>
                        <CustomTitle title={section.title} />
                        <Card className={styles.sectionCard}>
                            <div className={styles.sectionIcon}>{section.icon}</div>
                            <div className={`${styles.sectionContent} mb-16`}>
                                <Text type="secondary" className="mb-16 fs-16">
                                    {section.description}
                                </Text>
                                {expandedSection != section.title && (
                                    <Button
                                        type="default"
                                        onClick={() => handleToggleSection(section.title)}
                                        className={styles.actionButton}
                                    >
                                        {section.buttonText}
                                    </Button>
                                )}
                            </div>
                            {expandedSection === section.title && (
                                <Form form={forms} layout="vertical" onFinish={handleSubmit}>
                                    {renderForm(section.title)}
                                    <Form.Item>
                                        <Space className={styles.formButtons}>
                                            <Button type="default" onClick={handleCancel}>
                                                Cancel
                                            </Button>
                                            <Button type="primary" htmlType="submit">
                                                Save
                                            </Button>
                                        </Space>
                                    </Form.Item>
                                </Form>
                            )}
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default CreateCV;
