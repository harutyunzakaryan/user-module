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
    Checkbox,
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
import VolunteerExperience from '../../components/CVSections/VolunteerExperience';
import HobbieSection from '../../components/HobbieSection';
import AdditionalSection from '../../components/AdditionalSection';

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
    company_title: string;
    job_title: string;
    location: string;
    start_date: string;
    end_date: string | null;
    responsibilities: string;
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
    const [workExpForm] = Form.useForm();
    const [educationForm] = Form.useForm();
    const [volunteerForm] = Form.useForm();
    const [personalSkillsForm] = Form.useForm();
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
        createWorkExperience,
        deleteWorkExperience,
        getVolunteer,
        createVolunteer,
        deleteVolunteer,
    } = useClientApi();
    const { isDark } = useThemeMode();
    const [skills, setSkills] = useState<any[]>([]);
    const [stillWorking, setStillWorking] = useState(0);
    const [stillStudying, setStillStudying] = useState(0);
    const [volunteerExperience, setVolunteerExperience] = useState<any[]>([]);
    const [editingVolunteerExpIndex, setEditingVolunteerExpIndex] = useState<number | null>(null);
    const [volunteerExpForm] = Form.useForm();
    const [referencesForm] = Form.useForm();

    const handleToggleSection = (sectionTitle: string) => {
        setExpandedSections((prev) => ({ ...prev, [sectionTitle]: !prev[sectionTitle] }));
        switch (sectionTitle) {
            case 'Work experience':
                workExpForm.resetFields();
                break;
            case 'Education and training':
                educationForm.resetFields();
                break;
            case 'Volunteer experience':
                volunteerExpForm.resetFields();
                break;
            default:
                break;
        }
    };

    useEffect(() => {
        if (authContext?.authData?.user?.personal_skills) {
            const personalSkillIds = authContext.authData.user.personal_skills.map(
                (s: any) => s.skill_id,
            );
            personalSkillsForm.setFieldsValue({ personalSkills: personalSkillIds });
        }
    }, [authContext, skills]);

    useEffect(() => {
        const userPersonalSkillIds = authContext?.authData?.user?.personal_skills?.map((s: any) => s.skill_id) || [];
        if (userPersonalSkillIds.length && skills.length) {
            const allPresent = userPersonalSkillIds.every(id => skills.some(s => s.id === id));
            if (allPresent) {
                personalSkillsForm.setFieldsValue({ personalSkills: userPersonalSkillIds });
            }
        }
    }, [authContext?.authData?.user?.personal_skills, skills]);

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

        getVolunteer().then((res) => {
            if (Array.isArray(res)) {
                const typedRes = res as WorkExperienceType[];
                setVolunteerExperience(typedRes);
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
        const userPersonalSkills = authContext?.authData?.user?.personal_skills || [];
        setSkills(prevSkills => {
            const missing = userPersonalSkills.filter(
                ps => !prevSkills.some(s => s.id === ps.skill_id)
            ).map(ps => ({
                id: ps.skill_id,
                title: { en: ps.skillData?.title || '', am: ps.skillData?.title || '', ru: ps.skillData?.title || '' },
            }));
            return [...prevSkills, ...missing];
        });
    }, [authContext?.authData?.user?.personal_skills]);

    // AutoToggle sections if not empty
    useEffect(() => {
        const summary = authContext?.authData.user?.summary;
        const hobbies = authContext?.authData.user?.hobbies;
        const additional_info = authContext?.authData.user?.additional_info;
        setExpandedSections((prev) => {
            let newState = { ...prev };
            if (summary) newState['Summary'] = true;
            if (hobbies) newState['Interests and hobbies'] = true;
            if (additional_info) newState['Additional information'] = true;
            if (workExperience.length > 0) newState['Work experience'] = true;
            if (volunteerExperience.length > 0) newState['Volunteer experience'] = true;
            if (education.length > 0) newState['Education and training'] = true;
            if (authContext?.authData.user?.personal_skills?.length > 0) newState['Personal skills'] = true;
            return newState;
        });
    }, [authContext?.authData.user, workExperience, education, volunteerExperience]);

    useEffect(() => {
        setIsActivelySearching(authContext?.authData.user?.active_search === 1);
    }, [authContext?.authData.user?.active_search]);

    const handleCancel = (sectionTitle: string) => {
        setExpandedSections((prev) => ({ ...prev, [sectionTitle]: false }));
        switch (sectionTitle) {
            case 'Work experience':
                workExpForm.resetFields();
                break;
            case 'Education and training':
                educationForm.resetFields();
                break;
            case 'Volunteer experience':
                volunteerExpForm.resetFields();
                break;
            case 'Personal skills':
                // Do nothing here, let the form keep its state
                break;
            default:
                break;
        }
    };

    const handleRequestSkill = (values: { english: string; armenian: string; russian: string }) => {
        console.log('Requested new skill:', values);
        setIsRequestModalOpen(false);
    };

    const handleWorkExperienceEdit = (index: number) => {
        setEditingWorkExpIndex(index);
        setExpandedSections((prev) => ({ ...prev, ['Work experience']: true }));
        const exp = workExperience[index];
        workExpForm.setFieldsValue({
            company_title: exp.company_title,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), dayjs(exp.end_date)],
            description: exp.responsibilities,
        });
    };

    const handleWorkExperienceAdd = async () => {
        setEditingWorkExpIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Work experience']: true }));
        workExpForm.resetFields();

        const fresh = await getWorkExperience();
        if (Array.isArray(fresh)) setWorkExperience(fresh);
    };

    const handleWorkExperienceSubmit = async (values: any) => {
        const formattedExp = {
            company_title: values.company_title,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1] ? values.period[1].format('YYYY-MM-DD') : null,
            responsibilities: values.description,
        };

        if (editingWorkExpIndex !== null) {
            const newWorkExp = [...workExperience];
            newWorkExp[editingWorkExpIndex] = formattedExp;
            setWorkExperience(newWorkExp);
        } else {
            try {
                await createWorkExperience(formattedExp);
                handleWorkExperienceAdd();
            } catch (e) {
                console.error('Failed to create work experience', e);
            }
        }

        setEditingWorkExpIndex(null);
        workExpForm.resetFields();
        const fresh = await getWorkExperience();
        if (Array.isArray(fresh)) setWorkExperience(fresh);
    };

    const handleWorkExperienceDelete = async (id: number) => {
        try {
            await deleteWorkExperience(id);
            const fresh = await getWorkExperience();
            if (Array.isArray(fresh)) setWorkExperience(fresh);
        } catch (e) {
            console.error('Failed to delete work experience', e);
        }
    };

    const handleSummarySave = async (summary: string) => {
        await updateUserInfo({ summary });
        authContext?.setAuthData((prev) => ({
            ...prev,
            user: { ...prev.user!, summary },
        }));
    };

    const handleAdditionalSave = async (additional_info: string) => {
        await updateUserInfo({ additional_info });
        authContext?.setAuthData((prev) => ({
            ...prev,
            user: { ...prev.user!, additional_info },
        }));
    };

    const handleHobbieSave = async (hobbies: string) => {
        await updateUserInfo({ hobbies });
        authContext?.setAuthData((prev) => ({
            ...prev,
            user: { ...prev.user!, hobbies },
        }));
    };

    const handleSectionCancel = (sectionTitle: string) => {
        setExpandedSections((prev) => ({ ...prev, [sectionTitle]: false }));
    };

    const handleSummaryCancel = () => {};

    const handleEducationEdit = (index: number) => {
        setEditingEducationIndex(index);
        setExpandedSections((prev) => ({ ...prev, ['Education and training']: true }));
        const edu = education[index];
        educationForm.setFieldsValue({
            university_title: edu.university_title,
            degree: edu.degree,
            location: edu.location,
            period: [dayjs(edu.start_date), dayjs(edu.end_date)],
            still_working: !!Number(edu.still_working),
            education_details: edu.education_details,
        });
    };

    const handleEducationAdd = async () => {
        setEditingEducationIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Education and training']: true }));
        educationForm.resetFields();

        const fresh = await getEducation();
        if (Array.isArray(fresh)) setEducation(fresh);
    };

    const handleEducationSubmit = async (values: any) => {
        const formattedEdu = {
            university_title: values.university_title,
            degree: values.degree,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1] ? values.period[1].format('YYYY-MM-DD') : null,
            still_working: stillStudying,
            education_details: values.education_details,
        };

        try {
            if (editingEducationIndex !== null) {
                const id = education[editingEducationIndex].id;
                await updateEducation({ ...formattedEdu, id });
                const newEducation = [...education];
                newEducation[editingEducationIndex] = { ...formattedEdu, id };
                setEducation(newEducation);
            } else {
                const response = (await createEducation(formattedEdu)) as ApiResponse;
                if (response?.id) {
                    setEducation([...education, { ...formattedEdu, id: response.id }]);
                }
            }

            setEditingEducationIndex(null);
            educationForm.resetFields();
            const fresh = await getEducation();
            if (Array.isArray(fresh)) setEducation(fresh);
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
                            workExpForm.setFieldsValue({
                                summary: authContext?.authData.user?.summary,
                            });
                        }}
                        onSave={handleSummarySave}
                        onCancel={() => handleSectionCancel('Summary')}
                    />
                );
            case 'Work experience':
                return workExperience.length > 0 ? (
                    <WorkExperience
                        workExperience={workExperience}
                        onEdit={handleWorkExperienceEdit}
                        onAdd={handleWorkExperienceAdd}
                        onDelete={handleWorkExperienceDelete}
                        onCancel={() => handleSectionCancel('Work experience')}
                    />
                ) : (
                    <>
                        <Form
                            form={workExpForm}
                            layout="vertical"
                            onFinish={handleWorkExperienceSubmit}
                        >
                            <Form.Item
                                name="company_title"
                                label={t('companyName')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="job_title"
                                label={t('jobTitle')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="location"
                                label={t('location')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="period"
                                label={t('date')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <RangePicker
                                    style={{ width: '100%' }}
                                    disabled={[false, !!stillWorking]}
                                />
                            </Form.Item>
                            <Form.Item
                                name="still_working"
                                valuePropName="checked"
                                className="mb-18"
                            >
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <Checkbox
                                        checked={Boolean(stillWorking)}
                                        onChange={(e) => {
                                            setStillWorking(e.target.checked ? 1 : 0);
                                            if (e.target.checked) {
                                                const period = workExpForm.getFieldValue('period');
                                                workExpForm.setFieldsValue({
                                                    period: [period?.[0], null],
                                                });
                                            }
                                        }}
                                        style={{ marginRight: 8 }}
                                    />
                                    <span>{t('Still working')}</span>
                                </div>
                            </Form.Item>
                            <Form.Item name="description" label={t('jobDetails')}>
                                <div className={isDark() ? 'ckeditor-dark' : ''}>
                                    <CKEditor
                                        editor={ClassicEditor as any}
                                        data={workExpForm.getFieldValue('description')}
                                        onChange={(event, editor) => {
                                            const data = editor.getData();
                                            workExpForm.setFieldValue('description', data);
                                        }}
                                    />
                                </div>
                            </Form.Item>
                            <Form.Item>
                                <Space className={styles.buttons}>
                                    <Button
                                        type="default"
                                        onClick={() => handleCancel('Work experience')}
                                    >
                                        {t('cancel')}
                                    </Button>
                                    <Button type="primary" htmlType="submit">
                                        {t('addExperience')}
                                    </Button>
                                </Space>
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
                        onDelete={handleEducationDelete}
                    />
                ) : (
                    <Form form={educationForm} layout="vertical" onFinish={handleEducationSubmit}>
                        <Form.Item
                            name="university_title"
                            label="University/Organization name"
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="degree"
                            label="Degree/certificate"
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="location"
                            label={t('location')}
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="period"
                            label={t('date')}
                            rules={[{ required: true, message: t('required') }]}
                        >
                            <RangePicker
                                style={{ width: '100%' }}
                                disabled={[false, Boolean(stillStudying)]}
                            />
                        </Form.Item>
                        <Form.Item name="still_working" valuePropName="checked" className="mb-18">
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <Checkbox
                                    checked={Boolean(stillStudying)}
                                    onChange={(e) => {
                                        setStillStudying(e.target.checked ? 1 : 0);
                                        if (e.target.checked) {
                                            const period = educationForm.getFieldValue('period');
                                            educationForm.setFieldsValue({
                                                period: [period?.[0], null],
                                            });
                                        }
                                    }}
                                    style={{ marginRight: 8 }}
                                />
                                <span>{t('stillStudying') || 'Still studying'}</span>
                            </div>
                        </Form.Item>
                        <Form.Item name="education_details" label="Education Details">
                            <div className={isDark() ? 'ckeditor-dark' : ''}>
                                <CKEditor
                                    editor={ClassicEditor as any}
                                    data={educationForm.getFieldValue('education_details')}
                                    onChange={(event: any, editor: any) => {
                                        const data = editor.getData();
                                        educationForm.setFieldValue('education_details', data);
                                    }}
                                />
                            </div>
                        </Form.Item>
                        <Form.Item>
                            <Space className={styles.buttons}>
                                <Button
                                    type="default"
                                    onClick={() => handleCancel('Education and training')}
                                >
                                    {t('cancel')}
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    {t('addEducation')}
                                </Button>
                            </Space>
                        </Form.Item>
                    </Form>
                );
            case 'Volunteer experience':
                return volunteerExperience.length > 0 ? (
                    <VolunteerExperience
                        volunteerExperience={volunteerExperience}
                        onEdit={handleVolunteerExperienceEdit}
                        onAdd={handleVolunteerExperienceAdd}
                        onDelete={handleVolunteerExperienceDelete}
                    />
                ) : (
                    <>
                        <Form
                            form={volunteerForm}
                            layout="vertical"
                            onFinish={handleVolunteerExperienceSubmit}
                        >
                            <Form.Item
                                name="company_title"
                                label={t('companyName')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="job_title"
                                label={t('jobTitle')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="location"
                                label={t('location')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="period"
                                label={t('date')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <RangePicker
                                    style={{ width: '100%' }}
                                    disabled={[false, !!stillWorking]}
                                />
                            </Form.Item>
                            <Form.Item
                                name="still_working"
                                valuePropName="checked"
                                className="mb-18"
                            >
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <Checkbox
                                        checked={Boolean(stillWorking)}
                                        onChange={(e) => {
                                            setStillWorking(e.target.checked ? 1 : 0);
                                            if (e.target.checked) {
                                                const period =
                                                    volunteerForm.getFieldValue('period');
                                                volunteerForm.setFieldsValue({
                                                    period: [period?.[0], null],
                                                });
                                            }
                                        }}
                                        style={{ marginRight: 8 }}
                                    />
                                    <span>{t('Still working')}</span>
                                </div>
                            </Form.Item>
                            <Form.Item name="description" label={t('jobDetails')}>
                                <div className={isDark() ? 'ckeditor-dark' : ''}>
                                    <CKEditor
                                        editor={ClassicEditor as any}
                                        data={volunteerForm.getFieldValue('description')}
                                        onChange={(event, editor) => {
                                            const data = editor.getData();
                                            volunteerForm.setFieldValue('description', data);
                                        }}
                                    />
                                </div>
                            </Form.Item>
                            <Form.Item>
                                <Space className={styles.buttons}>
                                    <Button
                                        type="default"
                                        onClick={() => handleCancel('Volunteer experience')}
                                    >
                                        {t('cancel')}
                                    </Button>
                                    <Button type="primary" htmlType="submit">
                                        {t('addExperience')}
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'Professional skills':
                return (
                    <SkillsForm
                        onSave={(skills) => {
                            personalSkillsForm.setFieldsValue({ skills });
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Professional skills']: false,
                            }));
                        }}
                        onCancel={() => {
                            handleSectionCancel('Professional skills');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Professional skills']: false,
                            }));
                        }}
                    />
                );
            case 'Personal skills':
                return (
                    <Form form={personalSkillsForm} layout="vertical">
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
                        <Form.Item>
                            <Space className={styles.buttons}>
                                <Button
                                    type="default"
                                    onClick={() => handleCancel('Personal skills')}
                                >
                                    {t('cancel')}
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    {t('save')}
                                </Button>
                            </Space>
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
                            personalSkillsForm.setFieldsValue({ languages });
                            setExpandedSections((prev) => ({ ...prev, ['Languages']: false }));
                        }}
                        onCancel={() => {
                            handleSectionCancel('Languages');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Languages']: false,
                            }));
                        }}
                    />
                );
            case 'Video':
                return (
                    <>
                        <Form layout="vertical">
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
                            <Button>+ {t('addVideo')}</Button>
                            <Form.Item>
                                <Space className={styles.buttons}>
                                    <Button type="default" onClick={() => handleCancel('Video')}>
                                        {t('cancel')}
                                    </Button>
                                    <Button type="primary" htmlType="submit">
                                        {t('save')}
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'References':
                return (
                    <>
                        <Form form={referencesForm} layout="vertical">
                            <Text>Add information and contacts about your referrers</Text>
                            <Form.Item
                                name="institution"
                                label={t('firstName')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="last_name"
                                label={t('lastName')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="company_name"
                                label={t('companyName')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="email"
                                label={t('email')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input type="email" />
                            </Form.Item>
                            <Form.Item
                                name="phone"
                                label={t('phoneNumber')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item>
                                <Space className={styles.buttons}>
                                    <Button
                                        type="default"
                                        onClick={() => handleCancel('References')}
                                    >
                                        {t('cancel')}
                                    </Button>
                                    <Button type="primary" htmlType="submit">
                                        {t('save')}
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'Additional information':
                return (
                    <AdditionalSection
                        additional_info={authContext?.authData.user?.additional_info}
                        onEdit={() => {
                            workExpForm.setFieldsValue({
                                additional_info: authContext?.authData.user?.additional_info,
                            });
                        }}
                        onSave={handleAdditionalSave}
                        onCancel={() => handleSectionCancel('Additional information')}
                    />
                );
            case 'Interests and hobbies':
                return (
                    <HobbieSection
                        hobbies={authContext?.authData.user?.hobbies}
                        onEdit={() => {
                            workExpForm.setFieldsValue({
                                hobbies: authContext?.authData.user?.hobbies,
                            });
                        }}
                        onSave={handleHobbieSave}
                        onCancel={() => handleSectionCancel('Interests and hobbies')}
                    />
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

    const handleVolunteerExperienceAdd = async () => {
        setEditingVolunteerExpIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Volunteer experience']: true }));
        volunteerExpForm.resetFields();
        const fresh = await getVolunteer();
        if (Array.isArray(fresh)) setVolunteerExperience(fresh);
    };

    const handleVolunteerExperienceEdit = (index: number) => {
        setEditingVolunteerExpIndex(index);
        setExpandedSections((prev) => ({ ...prev, ['Volunteer experience']: true }));
        const exp = volunteerExperience[index];
        volunteerExpForm.setFieldsValue({
            company_title: exp.company_title,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), dayjs(exp.end_date)],
            description: exp.responsibilities,
        });
    };

    const handleVolunteerExperienceDelete = async (id: number) => {
        try {
            await deleteVolunteer(id);
            const fresh = await getVolunteer();
            if (Array.isArray(fresh)) setVolunteerExperience(fresh);
        } catch (e) {
            console.error('Failed to delete volunteer experience', e);
        }
    };

    const handleVolunteerExperienceSubmit = async (values: any) => {
        const formattedExp = {
            company_title: values.company_title,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1] ? values.period[1].format('YYYY-MM-DD') : null,
            responsibilities: values.description,
            still_working: values.still_working ? 1 : 0,
            isVolunteer: true,
        };
        try {
            await createVolunteer(formattedExp);
            const fresh = await getVolunteer();
            if (Array.isArray(fresh)) setVolunteerExperience(fresh);
        } catch (e) {
            console.error('Failed to create volunteer experience', e);
        }
        volunteerForm.resetFields();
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

                            {expandedSections[section.title] && <>{renderForm(section.title)}</>}
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default CreateCV;
