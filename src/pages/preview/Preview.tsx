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
    Modal,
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
import styles from './Preview.module.css';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setUser, loadUser } from '../../store/slices/authSlice';
import { useThemeMode } from '../../context/ThemeContext';
import EducationSection from '../../components/CVSections/EducationSection';
import VolunteerExperience from '../../components/CVSections/VolunteerExperience';
import HobbieSection from '../../components/HobbieSection';
import AdditionalSection from '../../components/AdditionalSection';
import PersonalSkillsForm from '../../components/PersonalSkillsForm';
import ReferenceForm from '../../components/ReferenceForm';
import message from '../../components/Message';
import VideoForm from '../../components/VideoForm';
import ShareCVModal from '../../components/ShareCVModal';
import PrivateCVModal from '../../components/PrivateCVModal';
import ruRU from 'antd/es/date-picker/locale/ru_RU';
import enUS from 'antd/es/date-picker/locale/en_US';
import enAM from 'antd/es/date-picker/locale/az_AZ';
import { COUNTRY_CODES } from '../../utils/helper';
import { ColorPicker } from 'antd';
import PdfPreviewModal from '../../components/PdfPreviewModal';

const CV_COMPLETENESS_INFO = `What is CV completeness?
CV completeness is defined by information available on your profile. The higher your CV completeness the higher your chances of finding a good job.
Work experience - 25%
Education or Volunteer experience - 25%
Languages - 15%
Skills - 15%
Additional information - 5%
Profile picture - 10%
Interests and Hobbies - 5%`;

interface WorkExperienceType {
    company_title: string;
    job_title: string;
    location: string;
    start_date: string;
    end_date: string | null;
    responsibilities: string;
    is_volunteer?: number;
    company_image?: string;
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

interface ReferenceExperienceItem {
    id: number;
    first_name: string;
    last_name: string;
    company: string;
    position: string;
    email: string;
    phone: string;
    referenceData?: {
        first_name: string;
        last_name: string;
        company: string;
        position: string;
    };
}

const CreateCV: React.FC = () => {
    const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
        Summary: true,
        'Work experience': true,
        'Education and training': true,
        'Volunteer experience': true,
        'Professional skills': true,
        'Personal skills': true,
        Languages: true,
        Video: true,
        References: true,
        'Additional information': true,
        'Interests and hobbies': true,
    });
    const [isActivelySearching, setIsActivelySearching] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [workExperience, setWorkExperience] = useState<WorkExperienceType[]>([]);
    const [education, setEducation] = useState<EducationType[]>([]);
    const [editingWorkExpIndex, setEditingWorkExpIndex] = useState<number | null>(null);
    const [editingEducationIndex, setEditingEducationIndex] = useState<number | null>(null);
    const [isPdfPreviewModalOpen, setIsPdfPreviewModalOpen] = useState(false);
    const { Text } = Typography;
    const { RangePicker } = DatePicker;
    const [workExpForm] = Form.useForm();
    const [educationForm] = Form.useForm();
    const [referenceForm] = Form.useForm();
    const [volunteerForm] = Form.useForm();
    const [personalSkillsForm] = Form.useForm();
    const [videoSectionForm] = Form.useForm();
    const { t, i18n } = useTranslation();
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const user = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();
    const maxCompleteness = useAppSelector((state) => state.auth.maxCompleteness);
    const progressPercent = maxCompleteness ?? 0;

    useEffect(() => {
        dispatch(loadUser());
    }, [dispatch]);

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
        getReference,
        createReference,
        deleteReference,
        getLanguages,
        getUserSkills,
        getHardUserSkills,
        getUserLanguages,
    } = useClientApi();
    const { isDark } = useThemeMode();
    const [skills, setSkills] = useState<any[]>([]);
    const [hardSkills, setHardSkills] = useState<any[]>([]);
    const [userLanguages, setUserLanguages] = useState<any[]>([]);
    const [userSkills, setUserSkills] = useState<any[]>([]);
    const [referenceExperience, setReferenceExperience] = useState<ReferenceExperienceItem[]>([]);
    const [stillWorking, setStillWorking] = useState(0);
    const [stillStudying, setStillStudying] = useState(0);
    const [volunteerExperience, setVolunteerExperience] = useState<any[]>([]);
    const [volunteerExpForm] = Form.useForm();
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
    const [isShareCVModalOpen, setIsShareCVModalOpen] = useState(false);
    const [isPrivateCVModalOpen, setIsPrivateCVModalOpen] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState<number | null>(0);
    const [selectedColor, setSelectedColor] = useState<string>('#212529');
    const [customColor, setCustomColor] = useState<string | null>(null);
    const [languages, setLanguages] = useState<Array<{ id: number; label: string }> | undefined>();
    const [rangePickerOpenIndex, setRangePickerOpenIndex] = useState<0 | 1 | null>(null);
    const [educationRangePickerOpenIndex, setEducationRangePickerOpenIndex] = useState<
        0 | 1 | null
    >(null);
    const [volunteerRangePickerOpenIndex, setVolunteerRangePickerOpenIndex] = useState<
        0 | 1 | null
    >(null);

    const sections = [
        {
            title: 'Summary',
            text: t('summary'),
            icon: <img src={Images.solutionOutlined} alt="Summary" />,
            description: t('summaryDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Work experience',
            text: t('workExperience'),
            icon: <img src={Images.goldOutlined} alt="Work experience" />,
            description: t('workExperienceDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Education and training',
            text: t('educationTraining'),
            icon: <img src={Images.readOutlined} alt="Education and training" />,
            description: t('educationTrainingDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Volunteer experience',
            text: t('volunteerExperience'),
            icon: <img src={Images.heartOutlined} alt="Volunteer experience" />,
            description: t('volunteerExperienceDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Professional skills',
            text: t('professionalSkills'),
            icon: <img src={Images.bulbOutlined} alt="Professional skills" />,
            description: t('professionalSkillsDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Personal skills',
            text: t('personalSkills'),
            icon: <img src={Images.userOutlined} alt="Personal skills" />,
            description: t('personalSkillsDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Languages',
            text: t('languages'),
            icon: <img src={Images.globalOutlined} alt="Languages" />,
            description: t('languagesDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Video',
            text: t('video'),
            icon: <img src={Images.videoCameraOutlined} alt="Video" />,
            description: t('videoDesc'),
            buttonText: t('add'),
        },
        {
            title: 'References',
            text: t('references'),
            icon: <img src={Images.booksOutlined} alt="References" />,
            description: t('referencesDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Additional information',
            text: t('additionalInformation'),
            icon: <img src={Images.infoCircleOutlined} alt="Additional information" />,
            description: t('additionalInformationDesc'),
            buttonText: t('add'),
        },
        {
            title: 'Interests and hobbies',
            text: t('interestsHobbies'),
            icon: <img src={Images.likeOutlined} alt="Interests and hobbies" />,
            description: t('interestsHobbiesDesc'),
            buttonText: t('add'),
        },
    ];

    const staticLanguages = [
        { id: 1, language_title: { en: 'English', am: 'Անգլերեն', ru: 'Английский' }, iso: 'en' },
        { id: 2, language_title: { en: 'Russian', am: 'Ռուսերեն', ru: 'Русский' }, iso: 'ru' },
        { id: 3, language_title: { en: 'Armenian', am: 'Հայերեն', ru: 'Армянский' }, iso: 'am' },
        { id: 4, language_title: { en: 'French', am: 'Ֆրանսերեն', ru: 'Французский' }, iso: 'fr' },
        { id: 5, language_title: { en: 'German', am: 'Գերմաներեն', ru: 'Немецкий' }, iso: 'de' },
        { id: 6, language_title: { en: 'Spanish', am: 'Իսպաներեն', ru: 'Испанский' }, iso: 'sp' },
        { id: 7, language_title: { en: 'Italian', am: 'Իտալերեն', ru: 'Итальянский' }, iso: 'it' },
        { id: 8, language_title: { en: 'Chinese', am: 'Չինարեն', ru: 'Китайский' }, iso: 'cn' },
        { id: 9, language_title: { en: 'Arabic', am: 'Արաբերեն', ru: 'Арабский' }, iso: 'ar' },
        { id: 10, language_title: { en: 'Pharsi', am: 'Պարսկերեն', ru: 'Персидский' }, iso: 'ir' },
        { id: 11, language_title: { en: 'Turkish', am: 'Թուրքերեն', ru: 'Турецкий' }, iso: 'tr' },
        {
            id: 12,
            language_title: { en: 'Ukrainian', am: 'Ուկրաիներեն', ru: 'Украинский' },
            iso: 'ua',
        },
        {
            id: 13,
            language_title: { en: 'Belarusian', am: 'Բելառուսերեն', ru: 'Белорусский' },
            iso: 'by',
        },
        { id: 14, language_title: { en: 'Estonian', am: 'Էստոներեն', ru: 'Эстонский' }, iso: 'ee' },
        { id: 15, language_title: { en: 'Georgian', am: 'Վրացերեն', ru: 'Грузинский' }, iso: 'ge' },
        { id: 16, language_title: { en: 'Kazakh', am: 'Ղազախերեն', ru: 'Казахский' }, iso: 'kz' },
        { id: 17, language_title: { en: 'Kyrgyz', am: 'Ղրղզերեն', ru: 'Кыргызский' }, iso: 'kg' },
        { id: 18, language_title: { en: 'Latvian', am: 'Լատվիերեն', ru: 'Латышский' }, iso: 'lv' },
        {
            id: 19,
            language_title: { en: 'Lithuanian', am: 'Լիտվերեն', ru: 'Литовский' },
            iso: 'lt',
        },
        {
            id: 20,
            language_title: { en: 'Moldovan', am: 'Մոլդովերեն', ru: 'Молдавский' },
            iso: 'md',
        },
        { id: 21, language_title: { en: 'Tajiki', am: 'Տաջիկերեն', ru: 'Таджикский' }, iso: 'tj' },
        {
            id: 22,
            language_title: { en: 'Turkmen', am: 'Թուրքմեներեն', ru: 'Туркменский' },
            iso: 'tm',
        },
        { id: 23, language_title: { en: 'Uzbek', am: 'Ուզբեկերեն', ru: 'Узбекский' }, iso: 'uz' },
        { id: 24, language_title: { en: 'Finnish', am: 'Ֆիններեն', ru: 'Финский' }, iso: 'fi' },
        {
            id: 25,
            language_title: { en: 'Romanian', am: 'Ռումիներեն', ru: 'Румынский' },
            iso: 'ro',
        },
        { id: 26, language_title: { en: 'Polish', am: 'Լեհերեն', ru: 'Польский' }, iso: 'pl' },
        {
            id: 27,
            language_title: { en: 'Macedonian', am: 'Մակեդոներեն', ru: 'Македонский' },
            iso: 'mk',
        },
        { id: 28, language_title: { en: 'Dutch', am: 'Հոլանդերեն', ru: 'Голландский' }, iso: 'nl' },
        { id: 29, language_title: { en: 'Japanese', am: 'Ճապոներոն', ru: 'Японский' }, iso: 'jp' },
        {
            id: 30,
            language_title: { en: 'Portuguese', am: 'Պորտուգալերեն', ru: 'Португальский' },
            iso: 'pt',
        },
        { id: 31, language_title: { en: 'Swedish', am: 'Շվեդերեն', ru: 'Шведский' }, iso: 'swe' },
        { id: 32, language_title: { en: 'Korean', am: 'Կորեերեն', ru: 'Kорейский' }, iso: 'ko' },
    ];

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
        if (user?.personal_skills) {
            const personalSkillIds = user.personal_skills.map((s: any) => s.skill_id);
            personalSkillsForm.setFieldsValue({ personalSkills: personalSkillIds });
        }

        videoSectionForm.setFieldsValue({
            video_url: user?.video_url,
            upload_video_text: user?.upload_video_text,
        });
    }, [user, skills]);

    useEffect(() => {
        const userPersonalSkillIds = user?.personal_skills?.map((s: any) => s.skill_id) || [];
        if (userPersonalSkillIds.length && skills.length) {
            const allPresent: boolean = userPersonalSkillIds.every((id: number) =>
                skills.some((s: any) => s.id === id),
            );
            if (allPresent) {
                personalSkillsForm.setFieldsValue({ personalSkills: userPersonalSkillIds });
            }
        }
    }, [user?.personal_skills, skills]);

    useEffect(() => {
        getUserSkills().then((res: any) => {
            setUserSkills(res || []);
        });

        getUserLanguages().then((res: any) => {
            setUserLanguages(res || []);
        });

        getReference().then((res: any) => {
            setReferenceExperience(res || []);
        });

        const languageOptions = staticLanguages.map((l) => ({
            id: l.id,
            label: l.language_title[i18n.language as 'en' | 'am' | 'ru'] || l.language_title.en,
        }));
        setLanguages(languageOptions);

        getSkills().then((res: any) => {
            const skillArr = Array.isArray(res) ? res : res.skills;
            setSkills(skillArr?.filter((s: any) => s.type === 1) || []);
            setHardSkills(skillArr?.filter((s: any) => s.type === 2) || []);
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
        const userPersonalSkills: any[] = user?.personal_skills || [];
        setSkills((prevSkills: any[]) => {
            const missing: any[] = userPersonalSkills
                .filter((ps: any) => !prevSkills.some((s: any) => s.id === ps.skill_id))
                .map((ps: any) => ({
                    id: ps.skill_id,
                    title: {
                        en: ps.skillData?.title || '',
                        am: ps.skillData?.title || '',
                        ru: ps.skillData?.title || '',
                    },
                }));
            return [...prevSkills, ...missing];
        });
    }, [user?.personal_skills]);

    useEffect(() => {
        setIsActivelySearching(!!user?.active_search);
    }, [user?.active_search]);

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
                break;
            default:
                break;
        }
    };

    const handleRequestSkill = (values: {
        type: string;
        title: { en: string; am: string; ru: string };
    }) => {
        setIsRequestModalOpen(false);
    };

    const handleWorkExperienceEdit = async (index: number) => {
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

        const fresh = await getWorkExperience();
        if (Array.isArray(fresh)) setWorkExperience(fresh);
    };

    const handleWorkExperienceAdd = async () => {
        setEditingWorkExpIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Work experience']: true }));
        workExpForm.resetFields();

        const fresh = await getWorkExperience();
        if (Array.isArray(fresh)) setWorkExperience(fresh);
    };

    const handleWorkExperienceSubmit = async (values: any) => {
        if (!values.period || !values.period[0]) {
            workExpForm.setFields([
                {
                    name: 'period',
                    errors: [t('required')],
                },
            ]);
            return;
        }

        const formattedExp = {
            company_title: values.company_title,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1] ? values.period[1].format('YYYY-MM-DD') : null,
            responsibilities: values.description,
            job_responsibilities: values.description,
        };

        if (editingWorkExpIndex !== null) {
            const newWorkExp = [...workExperience];
            newWorkExp[editingWorkExpIndex] = formattedExp;
            setWorkExperience(newWorkExp);
        } else {
            try {
                await createWorkExperience(formattedExp);
                message.success(t('success'));
                handleWorkExperienceAdd();
            } catch (e) {
                message.error(t('error'));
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
            message.success(t('success'));
            const fresh = await getWorkExperience();

            if (workExperience.length - 1 == 0) {
                handleCancel('Work Experience');
                handleSectionCancel('Work experience');
            }

            if (Array.isArray(fresh)) setWorkExperience(fresh);
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to delete work experience', e);
        }
    };

    const handleSummarySave = async (summary: string) => {
        try {
            await updateUserInfo({ summary });
            dispatch(setUser({ ...user!, summary }));
            message.success(t('success'));
            handleCancel('Summary');
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to update summary', e);
        }
    };

    const handleAdditionalSave = async (additional_info: string) => {
        try {
            await updateUserInfo({ additional_info });
            dispatch(setUser({ ...user!, additional_info }));
            message.success(t('success'));
            handleCancel('Additional information');
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to update additional info', e);
        }
    };

    const handleHobbieSave = async (hobbies: string) => {
        try {
            await updateUserInfo({ hobbies });
            dispatch(setUser({ ...user!, hobbies }));
            message.success(t('success'));
            handleCancel('Interests and hobbies');
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to update hobbies', e);
        }
    };

    const handleSectionCancel = (sectionTitle: string) => {
        setExpandedSections((prev) => ({ ...prev, [sectionTitle]: false }));
    };

    const handleSummaryCancel = () => {};

    const handleEducationEdit = async (index: number) => {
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

        const fresh = await getEducation();
        if (Array.isArray(fresh)) setEducation(fresh);
    };

    const handleEducationAdd = async () => {
        setEditingEducationIndex(null);
        setExpandedSections((prev) => ({ ...prev, ['Education and training']: true }));
        educationForm.resetFields();

        const fresh = await getEducation();
        if (Array.isArray(fresh)) setEducation(fresh);
    };

    const handleEducationSubmit = async (values: any) => {
        if (!values.period || !values.period[0]) {
            educationForm.setFields([
                {
                    name: 'period',
                    errors: [t('required')],
                },
            ]);
            return;
        }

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
                message.success(t('success'));
            } else {
                const response = (await createEducation(formattedEdu)) as ApiResponse;
                if (response?.id) {
                    setEducation([...education, { ...formattedEdu, id: response.id }]);
                    message.success(t('success'));
                }
            }

            setEditingEducationIndex(null);
            educationForm.resetFields();
            const fresh = await getEducation();
            if (Array.isArray(fresh)) setEducation(fresh);
        } catch (error) {
            message.error(t('error'));
            console.error('Failed to save education:', error);
        }
    };

    const handleEducationDelete = async (id: number) => {
        try {
            await deleteEducation(id);
            message.success(t('success'));
            if (education.length - 1 == 0) {
                handleCancel('Education and training');
                handleSectionCancel('Education and training');
            }
            setEducation(education.filter((edu) => edu.id !== id));
        } catch (error) {
            message.error(t('error'));
            console.error('Failed to delete education:', error);
        }
    };

    const renderForm = (section: string) => {
        switch (section) {
            case 'Summary':
                return (
                    <SummarySection
                        summary={user?.summary}
                        onEdit={() => {
                            workExpForm.setFieldsValue({
                                summary: user?.summary,
                            });
                        }}
                        onSave={handleSummarySave}
                        onCancel={() => handleSectionCancel('Summary')}
                        previewMode={true}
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
                        previewMode={true}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Education and training':
                return education.length > 0 ? (
                    <EducationSection
                        education={education}
                        onEdit={handleEducationEdit}
                        onAdd={handleEducationAdd}
                        onDelete={handleEducationDelete}
                        previewMode={true}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Volunteer experience':
                return volunteerExperience.length > 0 ? (
                    <VolunteerExperience
                        volunteerExperience={volunteerExperience}
                        onEdit={handleVolunteerExperienceEdit}
                        onAdd={handleVolunteerExperienceAdd}
                        onDelete={handleVolunteerExperienceDelete}
                        previewMode={true}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Professional skills':
                return skills.length > 0 ? (
                    <SkillsForm
                        hardSkills={hardSkills}
                        onCancel={() => {
                            handleSectionCancel('Professional skills');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Professional skills']: false,
                            }));
                        }}
                        turnEditin={skills.length === 0 ? true : false}
                        previewMode={true}
                        onSave={(updatedSkills) => {
                            console.log('Skills saved:', updatedSkills);
                        }}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Personal skills':
                return skills.length > 0 ? (
                    <PersonalSkillsForm
                        skills={skills}
                        personalSkillsForm={personalSkillsForm}
                        isRequestModalOpen={isRequestModalOpen}
                        setIsRequestModalOpen={setIsRequestModalOpen}
                        handleRequestSkill={handleRequestSkill}
                        handleCancel={handleCancel}
                        onCancel={() => handleSectionCancel('Personal skills')}
                        turnEditin={userSkills.length === 0 ? true : false}
                        previewMode={true}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Languages':
                return userLanguages.length > 0 ? (
                    <LanguageForm
                        onCancel={() => {
                            handleSectionCancel('Languages');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Languages']: false,
                            }));
                        }}
                        languageOptions={languages || []}
                        onSave={(updatedLanguages) => {
                            console.log('Languages saved:', updatedLanguages);
                        }}
                        turnEditin={userLanguages.length === 0 ? true : false}
                        previewMode={true}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Video':
                return (
                    <VideoForm
                        videoSectionForm={videoSectionForm}
                        videoUrl={user?.video_url}
                        videoText={user?.upload_video_text}
                        previewMode={true}
                        onSave={async ({ video_url, upload_video_text }) => {
                            try {
                                await updateUserInfo({ video_url, upload_video_text });
                                dispatch(
                                    setUser({
                                        ...user!,
                                        video_url,
                                        upload_video_text,
                                    }),
                                );
                                message.success(t('success'));
                            } catch (error: any) {
                                const errorString = error.toString().replace('Error: ', '');
                                const parsedError = JSON.parse(errorString);
                                message.error(parsedError[0]?.message || t('error'));
                            }
                        }}
                    />
                );
            case 'References':
                return referenceExperience.length > 0 ? (
                    <ReferenceForm
                        referenceExperience={referenceExperience}
                        onEdit={handleReferenceExperienceEdit}
                        onAdd={handleReferenceExperienceAdd}
                        onDelete={handleReferenceExperienceDelete}
                        previewMode={true}
                    />
                ) : (
                    <div className={styles.sectionContent}>
                        <Text>{t('noDataAvailable')}</Text>
                    </div>
                );
            case 'Additional information':
                return (
                    <AdditionalSection
                        additional_info={user?.additional_info}
                        onEdit={() => {
                            workExpForm.setFieldsValue({
                                additional_info: user?.additional_info,
                            });
                        }}
                        onSave={handleAdditionalSave}
                        onCancel={() => handleSectionCancel('Additional information')}
                        previewMode={true}
                    />
                );
            case 'Interests and hobbies':
                return (
                    <HobbieSection
                        hobbies={user?.hobbies}
                        onEdit={() => {
                            workExpForm.setFieldsValue({
                                hobbies: user?.hobbies,
                            });
                        }}
                        onSave={handleHobbieSave}
                        onCancel={() => handleSectionCancel('Interests and hobbies')}
                        previewMode={true}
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
        setIsProfileModalOpen(false);
    };

    const handleShareCVClick = () => {
        if (user?.is_private) {
            setIsPrivateCVModalOpen(true);
        } else {
            setIsShareCVModalOpen(true);
        }
    };

    const handleShareCVModalClose = () => {
        setIsShareCVModalOpen(false);
    };

    const handlePrivateCVModalClose = () => {
        setIsPrivateCVModalOpen(false);
    };

    const handleTogglePrivacy = (isPrivate: boolean) => {
        console.log('Privacy toggled:', isPrivate);
    };

    const switchAction = () => {
        setIsActivelySearching(!isActivelySearching);
        changeActiveSearch({ active_search: isActivelySearching ? 0 : 1 });
    };

    const handleVolunteerExperienceAdd = async () => {
        setExpandedSections((prev) => ({ ...prev, ['Volunteer experience']: true }));
        volunteerExpForm.resetFields();
        const fresh = await getVolunteer();
        if (Array.isArray(fresh)) setVolunteerExperience(fresh);
    };

    const handleVolunteerExperienceEdit = async (index: number) => {
        setExpandedSections((prev) => ({ ...prev, ['Volunteer experience']: true }));
        const exp = volunteerExperience[index];
        volunteerExpForm.setFieldsValue({
            company_title: exp.company_title,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), dayjs(exp.end_date)],
            description: exp.responsibilities,
        });

        const fresh = await getVolunteer();
        if (Array.isArray(fresh)) setVolunteerExperience(fresh);
    };

    const handleVolunteerExperienceDelete = async (id: number) => {
        try {
            await deleteVolunteer(id);
            const fresh = await getVolunteer();
            message.success(t('success'));
            if (volunteerExperience.length - 1 == 0) {
                handleCancel('Volunteer Experience');
                handleSectionCancel('Volunteer Experience');
            }
            if (Array.isArray(fresh)) setVolunteerExperience(fresh);
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to delete volunteer experience', e);
        }
    };

    const handleReferenceExperienceSubmit = async (values: any) => {
        const formattedExp = {
            first_name: values.first_name,
            last_name: values.last_name,
            company: values.company,
            position: values.position,
            email: values.email,
            phone: values.phone,
        };
        try {
            await createReference(formattedExp);
            const fresh = await getReference();
            if (Array.isArray(fresh)) setReferenceExperience(fresh);
            message.success(t('success'));
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to create reference', e);
        }
        referenceForm.resetFields();
    };

    const handleVolunteerExperienceSubmit = async (values: any) => {
        if (!values.period || !values.period[0]) {
            volunteerExpForm.setFields([
                {
                    name: 'period',
                    errors: [t('required')],
                },
            ]);
            return;
        }
        const formattedExp = {
            company_title: values.company_title,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: values.period[1] ? values.period[1].format('YYYY-MM-DD') : null,
            responsibilities: values.description,
            job_responsibilities: values.description,
            still_working: values.still_working ? 1 : 0,
            is_volunteer: 1,
        };
        try {
            await createVolunteer({ ...formattedExp, isVolunteer: 1 });
            const fresh = await getVolunteer();
            if (Array.isArray(fresh)) setVolunteerExperience(fresh);
            message.success(t('success'));
        } catch (e) {
            message.error(t('error'));
            console.error('Failed to create volunteer experience', e);
        }
        volunteerForm.resetFields();
    };

    const handleReferenceExperienceAdd = async () => {
        setExpandedSections((prev) => ({ ...prev, ['References']: true }));
        referenceForm.resetFields();
        const fresh = await getReference();
        if (Array.isArray(fresh)) setReferenceExperience(fresh);
    };

    const handleReferenceExperienceEdit = async (index: number) => {
        setExpandedSections((prev) => ({ ...prev, ['References']: true }));
        const exp = referenceExperience[index];
        referenceForm.setFieldsValue({
            first_name: exp.first_name,
            last_name: exp.last_name,
            company: exp.company,
            email: exp.email,
            phone: exp.phone,
        });

        const fresh = await getReference();
        if (Array.isArray(fresh)) setReferenceExperience(fresh);
    };

    const handleReferenceExperienceDelete = async (id: number) => {
        await deleteReference(id);
        message.success(t('success'));
        if (referenceExperience.length - 1 == 0) {
            handleCancel('References');
            handleSectionCancel('References');
        }
        setReferenceExperience(referenceExperience.filter((ref) => ref.id !== id));
    };

    const previewTemplates = [Images.pdf1, Images.pdf2];
    const previewColors = ['#212529', '#6FCF97', '#BDBDBD', '#56CCF2', '#000000'];

    const getAntdLocale = (lang: string) => {
        if (lang === 'ru') return ruRU;
        if (lang === 'am') return enAM;
        return enUS;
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
                <div className={styles.headerBottom}>
                    <div className={styles.progressSection}>
                        <div className={styles.progressRow}>
                            <Text className="fs-12" strong type="secondary">
                                {t('resumeFilledIn')}
                            </Text>
                            <Progress percent={progressPercent} size="small" />
                            <Tooltip
                                title={
                                    <span dangerouslySetInnerHTML={{ __html: t('cvTooltip') }} />
                                }
                            >
                                <InfoCircleOutlined className={styles.infoIcon} />
                            </Tooltip>
                        </div>
                    </div>
                    <div className={styles.actionButtons}>
                        <Button
                            size="small"
                            type="text"
                            onClick={() => setIsPreviewModalOpen(true)}
                            icon={<DownloadOutlined />}
                        >
                            {t('downloadMyCV')}
                        </Button>
                    </div>
                </div>
            </div>

            <Row gutter={[16, 16]} className={styles.sections}>
                {sections.map((section, index) => (
                    <Col xs={24} key={index}>
                        <CustomTitle title={section.text} />
                        <Card className={styles.sectionCard}>
                            {!expandedSections[section.title] && (
                                <>
                                    <div className={styles.sectionIcon}>{section.icon}</div>
                                    <div className={`${styles.sectionContent} mb-16`}>
                                        <Text type="secondary" className="mb-2 fs-14">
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

            {isPreviewModalOpen && (
                <Modal
                    open={isPreviewModalOpen}
                    onCancel={() => setIsPreviewModalOpen(false)}
                    title={<div style={{ fontWeight: 600 }}>{t('choosePreviewOption')}</div>}
                    footer={[
                        <Button key="cancel" onClick={() => setIsPreviewModalOpen(false)}>
                            {t('cancel')}
                        </Button>,
                        <Button
                            key="preview"
                            type="primary"
                            onClick={() => {
                                setIsPreviewModalOpen(false);
                                setIsPdfPreviewModalOpen(true);
                            }}
                        >
                            {t('preview')}
                        </Button>,
                    ]}
                    width={800}
                >
                    <div style={{ marginBottom: 16 }}>
                        <div style={{ color: '#888' }}>{t('choosePreviewDesc')}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 24 }}>
                        {previewTemplates.map((src, idx) => (
                            <div
                                key={idx}
                                style={{
                                    border:
                                        selectedTemplate === idx
                                            ? '2px solid #27AE60'
                                            : '1px solid #eee',
                                    borderRadius: 8,
                                    padding: 4,
                                    cursor: 'pointer',
                                    background: '#fff',
                                    boxShadow:
                                        selectedTemplate === idx ? '0 0 0 2px #27AE60' : undefined,
                                }}
                                onClick={() => setSelectedTemplate(idx)}
                            >
                                <img
                                    src={src}
                                    alt={`CV Template ${idx + 1}`}
                                    style={{
                                        width: 120,
                                        height: 170,
                                        objectFit: 'cover',
                                        borderRadius: 6,
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                    <div style={{ marginBottom: 16, fontWeight: 500 }}>
                        {t('chooseColorForYourResume')}
                    </div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                        {previewColors.map((color) => (
                            <div
                                key={color}
                                style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 6,
                                    border:
                                        selectedColor === color
                                            ? '2px solid #27AE60'
                                            : '1px solid #eee',
                                    background: color,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow:
                                        selectedColor === color ? '0 0 0 2px #27AE60' : undefined,
                                }}
                                onClick={() => setSelectedColor(color)}
                            />
                        ))}
                        <ColorPicker
                            value={customColor ?? undefined}
                            onChange={(color) => {
                                const hex = color.toHexString();
                                setCustomColor(hex);
                                setSelectedColor(hex);
                            }}
                            format="hex"
                            size="small"
                            showText={false}
                            allowClear={false}
                        >
                            <div
                                style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 6,
                                    backgroundColor: customColor ?? 'transparent',
                                    border:
                                        selectedColor === (customColor ?? '')
                                            ? '2px solid #27AE60'
                                            : '1px solid #eee',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow:
                                        selectedColor === (customColor ?? '')
                                            ? '0 0 0 2px #27AE60'
                                            : undefined,
                                }}
                            >
                                {!customColor && (
                                    <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
                                )}
                            </div>
                        </ColorPicker>
                    </div>
                </Modal>
            )}

            <ShareCVModal open={isShareCVModalOpen} onClose={handleShareCVModalClose} />

            <PrivateCVModal
                open={isPrivateCVModalOpen}
                onClose={handlePrivateCVModalClose}
                onTogglePrivacy={handleTogglePrivacy}
                isPrivate={user?.is_private || false}
            />

            <PdfPreviewModal
                open={isPdfPreviewModalOpen}
                onClose={() => setIsPdfPreviewModalOpen(false)}
                onBack={() => setIsPreviewModalOpen(true)}
                templateType={selectedTemplate || 0}
                color={selectedColor}
            />
        </div>
    );
};

export default CreateCV;
