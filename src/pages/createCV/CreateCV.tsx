import React, { useContext, useEffect, useState } from 'react';
import {
    Typography,
    Button,
    Card,
    Progress,
    Row,
    Col,
    Form,
    Input,
    Select,
    Dropdown,
    Switch,
    Tooltip,
    Space,
    DatePicker,
} from '@hkarapetyan/react-component';
import {
    DownOutlined,
    ShareAltOutlined,
    DownloadOutlined,
    EyeOutlined,
    InfoCircleOutlined,
} from '@ant-design/icons';
import ProfileCard from '../../components/ProfileCard';
import ProfileEditModal from '../../components/ProfileEditModal';
import CustomTitle from '../../components/CustomTitle';
import WorkExperience from '../../components/CVSections/WorkExperience';
import SkillsForm from '../../components/SkillsForm';
import LanguageForm from '../../components/LanguageForm';
import RequestSkillModal from '../../components/RequestSkillModal';
import SummarySection from '../../components/SummarySection';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import { useClientApi } from '../../api/clientApi';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import styles from './CreateCV.module.css';
import { AuthContext } from '../../context/AuthContext';
import { useThemeMode } from '../../context/ThemeContext';
import EducationSection from '../../components/CVSections/EducationSection';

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

interface WorkExperienceType {
    company: string;
    job_title: string;
    location: string;
    start_date: string;
    end_date: string;
    description: string;
}

interface EducationType {
    id: number;
    university_title: string;
    degree: string;
    location: string;
    start_date: string;
    end_date: string;
    still_working: number;
    education_details: string;
}

interface ApiResponse {
    id: number;
    [key: string]: any;
}

const CreateCV: React.FC = () => {
    const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
    const [isActivelySearching, setIsActivelySearching] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [workExperience, setWorkExperience] = useState<WorkExperienceType[]>([]);
    const [education, setEducation] = useState<EducationType[]>([]);
    const [editingWorkExpIndex, setEditingWorkExpIndex] = useState<number | null>(null);
    const [editingEducationIndex, setEditingEducationIndex] = useState<number | null>(null);
    const { Text } = Typography;
    const { RangePicker } = DatePicker;
    const [forms] = Form.useForm();
    const { t, i18n } = useTranslation();
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const authContext = useContext(AuthContext);
    const {
        getWorkExperience,
        changeActiveSearch,
        updateUserInfo,
        getEducation,
        updateEducation,
        createEducation,
        deleteEducation,
        getSkills,
    } = useClientApi();
    const { isDark } = useThemeMode();
    const [skills, setSkills] = useState<any[]>([]);
    const handleToggleSection = (sectionTitle: string) => {
        setExpandedSections((prev) => ({ ...prev, [sectionTitle]: !prev[sectionTitle] }));
        forms.resetFields();
    };

    useEffect(() => {
        if (authContext?.authData?.user?.personal_skills) {
            const personalSkillIds = authContext.authData.user.personal_skills.map(
                (s: any) => s.skill_id,
            );
            forms.setFieldsValue({ personalSkills: personalSkillIds });
        }
    }, [authContext]);

    const handleSubmit = (values: any) => {
        console.log(
            `${Object.keys(expandedSections).find((key) => expandedSections[key])} values:`,
            values,
        );
        setExpandedSections((prev) => ({
            ...prev,
            ...Object.fromEntries(Object.keys(prev).map((key) => [key, false])),
        }));
        forms.resetFields();
    };

    useEffect(() => {
        getSkills().then((res: any) => {
            const skillArr = Array.isArray(res) ? res : res.skills;
            setSkills(skillArr?.filter((s: any) => s.type === 1) || []);
        });

        getWorkExperience().then((res) => {
            if (Array.isArray(res)) {
                const typedRes = res as WorkExperienceType[];
                setWorkExperience(typedRes);
            }
        });
        getEducation().then((res) => {
            if (Array.isArray(res)) {
                const typedRes = res as EducationType[];
                setEducation(typedRes);
            }
        });
    }, []);

    useEffect(() => {
        const summary = authContext?.authData.user?.summary;
        setExpandedSections((prev) => {
            let newState = { ...prev };
            if (summary) newState['Summary'] = true;
            if (workExperience.length > 0) newState['Work experience'] = true;
            if (education.length > 0) newState['Education and training'] = true;
            return newState;
        });
    }, [authContext?.authData.user?.summary, workExperience, education]);

    useEffect(() => {
        setIsActivelySearching(authContext?.authData.user?.active_search === 1);
    }, [authContext?.authData.user?.active_search]);

    const handleCancel = (sectionTitle: string) => {
        setExpandedSections((prev) => ({ ...prev, [sectionTitle]: false }));
        forms.resetFields();
    };

    const handleRequestSkill = (values: { english: string; armenian: string; russian: string }) => {
        console.log('Requested new skill:', values);
        setIsRequestModalOpen(false);
    };

    const handleWorkExperienceEdit = (index: number) => {
        setEditingWorkExpIndex(index);
        setExpandedSections((prev) => ({ ...prev, ['Work experience']: true }));
        const exp = workExperience[index];
        forms.setFieldsValue({
            company: exp.company,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), dayjs(exp.end_date)],
            description: exp.description,
        });
    };

    const handleWorkExperienceAdd = () => {
        setEditingWorkExpIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Work experience']: true }));
        forms.resetFields();
    };

    const handleWorkExperienceSubmit = (values: any) => {
        const formattedExp = {
            company: values.company,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1].format('YYYY-MM-DD'),
            description: values.description,
        };

        if (editingWorkExpIndex !== null) {
            const newWorkExp = [...workExperience];
            newWorkExp[editingWorkExpIndex] = formattedExp;
            setWorkExperience(newWorkExp);
        } else {
            setWorkExperience([...workExperience, formattedExp]);
        }

        setEditingWorkExpIndex(null);
        forms.resetFields();
    };

    const handleSummarySave = async (summary: string) => {
        await updateUserInfo({ summary });
        authContext?.setAuthData((prev) => ({
            ...prev,
            user: { ...prev.user!, summary },
        }));
    };

    const handleSummaryCancel = () => {};

    const handleEducationEdit = (index: number) => {
        setEditingEducationIndex(index);
        setExpandedSections((prev) => ({ ...prev, ['Education and training']: true }));
        const edu = education[index];
        forms.setFieldsValue({
            university_title: edu.university_title,
            degree: edu.degree,
            location: edu.location,
            period: [dayjs(edu.start_date), dayjs(edu.end_date)],
            still_working: edu.still_working === 1,
            education_details: edu.education_details,
        });
    };

    const handleEducationAdd = () => {
        setEditingEducationIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Education and training']: true }));
        forms.resetFields();
    };

    const handleEducationSubmit = async (values: any) => {
        const formattedEdu = {
            id: editingEducationIndex !== null ? education[editingEducationIndex].id : undefined,
            university_title: values.university_title,
            degree: values.degree,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1].format('YYYY-MM-DD'),
            still_working: values.still_working ? 1 : 0,
            education_details: values.education_details,
        };

        try {
            if (editingEducationIndex !== null) {
                await updateEducation({ ...formattedEdu, id: formattedEdu.id! });
                const newEducation = [...education];
                newEducation[editingEducationIndex] = { ...formattedEdu, id: formattedEdu.id! };
                setEducation(newEducation);
            } else {
                const response = (await createEducation(formattedEdu)) as ApiResponse;
                if (response?.id) {
                    setEducation([...education, { ...formattedEdu, id: response.id }]);
                }
            }

            setEditingEducationIndex(null);
            forms.resetFields();
        } catch (error) {
            console.error('Failed to save education:', error);
        }
    };

    const handleEducationDelete = async (id: number) => {
        try {
            await deleteEducation(id);
            setEducation(education.filter((edu) => edu.id !== id));
        } catch (error) {
            console.error('Failed to delete education:', error);
        }
    };

    const renderForm = (section: string) => {
        switch (section) {
            case 'Summary':
                return (
                    <SummarySection
                        summary={authContext?.authData.user?.summary}
                        onEdit={() => {
                            forms.setFieldsValue({ summary: authContext?.authData.user?.summary });
                        }}
                        onSave={handleSummarySave}
                    />
                );
            case 'Work experience':
                return workExperience.length > 0 ? (
                    <WorkExperience
                        workExperience={workExperience}
                        onEdit={handleWorkExperienceEdit}
                        onAdd={handleWorkExperienceAdd}
                    />
                ) : (
                    <>
                        <Form form={forms} layout="vertical" onFinish={handleSubmit}>
                            <Form.Item
                                name="company"
                                label="Company name"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="job_title"
                                label="Job title"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="location"
                                label="Location"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="period"
                                label="Date"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <RangePicker style={{ width: '100%' }} />
                            </Form.Item>
                            <Form.Item name="description" label="Job details">
                                <div className={isDark() ? 'ckeditor-dark' : ''}>
                                    <CKEditor
                                        editor={ClassicEditor as any}
                                        data={forms.getFieldValue('description')}
                                        onChange={(event, editor) => {
                                            const data = editor.getData();
                                            forms.setFieldValue('description', data);
                                        }}
                                    />
                                </div>
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'Education and training':
                return education.length > 0 ? (
                    <EducationSection
                        education={education}
                        onEdit={handleEducationEdit}
                        onAdd={handleEducationAdd}
                    />
                ) : (
                    <Form form={forms} layout="vertical" onFinish={handleEducationSubmit}>
                        <Form.Item
                            name="university_title"
                            label="University/Organization name"
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item
                            name="degree"
                            label="Degree/certificate"
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item
                            name="location"
                            label="Location"
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Input placeholder="Type..." />
                        </Form.Item>
                        <Form.Item
                            name="period"
                            label="Date"
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <RangePicker style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name="still_working" valuePropName="checked">
                            <Switch /> {t('stillStudying') || 'Still studying'}
                        </Form.Item>
                        <Form.Item name="education_details" label="Education Details">
                            <div className={isDark() ? 'ckeditor-dark' : ''}>
                                <CKEditor
                                    editor={ClassicEditor as any}
                                    data={forms.getFieldValue('education_details')}
                                    onChange={(event: any, editor: any) => {
                                        const data = editor.getData();
                                        forms.setFieldValue('education_details', data);
                                    }}
                                />
                            </div>
                        </Form.Item>
                        <Form.Item>
                            <Space>
                                <Button
                                    type="default"
                                    onClick={() => handleCancel('Education and training')}
                                >
                                    Cancel
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    Add Education
                                </Button>
                            </Space>
                        </Form.Item>
                    </Form>
                );
            case 'Volunteer experience':
                return (
                    <>
                        <Form form={forms} layout="vertical" onFinish={handleEducationSubmit}>
                            <Form.Item
                                name="organization"
                                label="Organization"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type" />
                            </Form.Item>
                            <Form.Item
                                name="job_title"
                                label="Job Title"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type" />
                            </Form.Item>
                            <Form.Item
                                name="location"
                                label="Location"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="period"
                                label="Date"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <RangePicker style={{ width: '100%' }} />
                            </Form.Item>
                            <Form.Item name="description" label="Volunteering Details">
                                <div className={isDark() ? 'ckeditor-dark' : ''}>
                                    <CKEditor
                                        editor={ClassicEditor as any}
                                        data={forms.getFieldValue('description')}
                                        onChange={(event, editor) => {
                                            const data = editor.getData();
                                            forms.setFieldValue('description', data);
                                        }}
                                    />
                                </div>
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'Professional skills':
                return (
                    <SkillsForm
                        onSave={(skills) => {
                            forms.setFieldsValue({ skills });
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Professional skills']: false,
                            }));
                        }}
                        onCancel={() =>
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Professional skills']: false,
                            }))
                        }
                    />
                );
            case 'Personal skills':
                return (
                    <Form form={forms} layout="vertical">
                        <Form.Item
                            name="personalSkills"
                            label="Please add up to 10 soft skills that best describe you from professional perspective. If you can't find required skill, you can Request below. Please note that total number of skills, including requested, cannot exceed 10."
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Select
                                mode="multiple"
                                placeholder="Select soft skills"
                                maxTagCount={10}
                                style={{ width: '100%' }}
                                className="mt-16"
                            >
                                {skills.map((skill) => (
                                    <Select.Option key={skill.id} value={skill.id}>
                                        {skill.title?.[i18n.language] || skill.title?.en || ''}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                        <div className={styles.requestSkill}>
                            Can't find what you're looking for?{' '}
                            <a
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsRequestModalOpen(true);
                                }}
                            >
                                Request a new skill
                            </a>
                        </div>
                        <RequestSkillModal
                            open={isRequestModalOpen}
                            onCancel={() => setIsRequestModalOpen(false)}
                            onSave={handleRequestSkill}
                        />
                    </Form>
                );
            case 'Languages':
                return (
                    <LanguageForm
                        onSave={(languages) => {
                            forms.setFieldsValue({ languages });
                            setExpandedSections((prev) => ({ ...prev, ['Languages']: false }));
                        }}
                        onCancel={() =>
                            setExpandedSections((prev) => ({ ...prev, ['Languages']: false }))
                        }
                    />
                );
            case 'Video':
                return (
                    <>
                        <Form.Item
                            name="videoUrl"
                            label="Here you can place a link to your Youtube or Vimeo video. Along with the video, also provide an appropriate description to complete your CV."
                            rules={[
                                { required: true, message: t('required') },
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
                        <Form form={forms} layout="vertical" onFinish={handleSubmit}>
                            <Text>Add information and contacts about your referrers</Text>
                            <Form.Item
                                name="institution"
                                label="First name"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="last_name"
                                label="Last name"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="company_name"
                                label="Company name"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="email"
                                label="Email"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input type="email" placeholder="Type..." />
                            </Form.Item>
                            <Form.Item
                                name="phone"
                                label="Phone number"
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input placeholder="Type..." />
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'Additional information':
                return (
                    <Form.Item
                        name="additionalInfo"
                        label="Any other useful information that will help you stand out from the crowd and provide more information on your background"
                    >
                        <div className={isDark() ? 'ckeditor-dark' : ''}>
                            <CKEditor
                                editor={ClassicEditor as any}
                                data={forms.getFieldValue('description')}
                                onChange={(event, editor) => {
                                    const data = editor.getData();
                                    forms.setFieldValue('description', data);
                                }}
                            />
                        </div>
                    </Form.Item>
                );
            case 'Interests and hobbies':
                return (
                    <Form.Item
                        name="hobbies"
                        label="Hobbies and interests represent what you love to do, try to include hobbies and interests that describe you"
                    >
                        <div className={isDark() ? 'ckeditor-dark' : ''}>
                            <CKEditor
                                editor={ClassicEditor as any}
                                data={forms.getFieldValue('description')}
                                onChange={(event, editor) => {
                                    const data = editor.getData();
                                    forms.setFieldValue('description', data);
                                }}
                            />
                        </div>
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

    const switchAction = () => {
        setIsActivelySearching(!isActivelySearching);
        changeActiveSearch({ active_search: isActivelySearching ? 0 : 1 });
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
        <div className={styles.container}>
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
                            onChange={switchAction}
                            style={{ backgroundColor: isActivelySearching ? '#52c41a' : undefined }}
                        />
                        <Text style={{ color: isActivelySearching ? '#52c41a' : undefined }}>
                            {t('activelySearching')}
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
                            {!expandedSections[section.title] && (
                                <>
                                    <div className={styles.sectionIcon}>{section.icon}</div>
                                    <div className={`${styles.sectionContent} mb-16`}>
                                        <Text type="secondary" className="mb-16 fs-16">
                                            {section.description}
                                        </Text>
                                        <Button
                                            type="default"
                                            onClick={() => handleToggleSection(section.title)}
                                            className={styles.actionButton}
                                        >
                                            {section.buttonText}
                                        </Button>
                                    </div>
                                </>
                            )}

                            {expandedSections[section.title] && (
                                <>
                                    {renderForm(section.title)}
                                    {((section.title === 'Summary' &&
                                        !authContext?.authData.user?.summary) ||
                                        (section.title === 'Work experience' &&
                                            workExperience.length === 0) ||
                                        (section.title !== 'Summary' &&
                                            section.title !== 'Work experience')) && (
                                        <Space className={styles.formButtons}>
                                            <Button
                                                type="default"
                                                onClick={() => handleCancel(section.title)}
                                            >
                                                Cancel
                                            </Button>
                                            <Button type="primary" htmlType="submit">
                                                Save
                                            </Button>
                                        </Space>
                                    )}
                                </>
                            )}
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default CreateCV;
