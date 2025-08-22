import React, { useContext, useEffect, useRef, useState } from 'react';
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
import styles from './CreateCV.module.css';
import { AuthContext } from '../../context/AuthContext';
import { useThemeMode } from '../../context/ThemeContext';
import EducationSection from '../../components/CVSections/EducationSection';
import VolunteerExperience from '../../components/CVSections/VolunteerExperience';
import HobbieSection from '../../components/HobbieSection';
import AdditionalSection from '../../components/AdditionalSection';
import PersonalSkillsForm from '../../components/PersonalSkillsForm';
import ReferenceForm from '../../components/ReferenceForm';
import PhoneInput from '../../components/PhoneInput';
import message from '../../components/Message';
import VideoForm from '../../components/VideoForm';
import ShareCVModal from '../../components/ShareCVModal';
import PrivateCVModal from '../../components/PrivateCVModal';
import HideActivelyModal from '../../components/HideActivelyModal';
import PdfPreviewModal from '../../components/PdfPreviewModal';
import ruRU from 'antd/es/date-picker/locale/ru_RU';
import enUS from 'antd/es/date-picker/locale/en_US';
import enAM from 'antd/es/date-picker/locale/az_AZ';
import { COUNTRY_CODES } from '../../utils/helper';
import { CountryCode, getCountryCallingCode, phoneValidationRule } from '../../utils/validation';
import { Link, useNavigate } from 'react-router-dom';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import { useAppSelector } from '../../store/hooks';
import { useActivelyAlertModal } from '../../hooks/useActivelyAlert';
import { ColorPicker } from 'antd';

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
    const [referenceForm] = Form.useForm();
    const [volunteerForm] = Form.useForm();
    const [personalSkillsForm] = Form.useForm();
    const [videoSectionForm] = Form.useForm();
    const { t, i18n } = useTranslation();
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const authContext = useContext(AuthContext);
    const navigate = useNavigate();
    const { getInternalUrl } = useLocalizedUrl();
    const user = useAppSelector((state) => state.auth.user);
    const maxCompleteness = useAppSelector((state) => state.auth.maxCompleteness);
    const progressPercent = typeof maxCompleteness === 'number' ? maxCompleteness : 0;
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

    // Modals for Actively Searching toggle
    const [isLowCompletenessModalOpen, setIsLowCompletenessModalOpen] = useState(false);
    const [isHideCompaniesModalOpen, setIsHideCompaniesModalOpen] = useState(false);
    const [isActivateBadgeInfoOpen, setIsActivateBadgeInfoOpen] = useState(false);
    const [initialHiddenCompanies, setInitialHiddenCompanies] = useState<string[]>([]);
    const [isActivelyAlertOpen, setIsActivelyAlertOpen] = useState(false);
    const { isDark } = useThemeMode();
    const [skills, setSkills] = useState<any[]>([]);
    const [hardSkills, setHardSkills] = useState<any[]>([]);
    const [userLanguages, setUserLanguages] = useState<any[]>([]);
    const [userSkills, setUserSkills] = useState<any[]>([]);
    const [hardUserSkills, setHardUserSkills] = useState<any[]>([]);
    const [referenceExperience, setReferenceExperience] = useState<ReferenceExperienceItem[]>([]);
    const [stillWorking, setStillWorking] = useState(0);
    const [stillStudying, setStillStudying] = useState(0);
    const [volunteerExperience, setVolunteerExperience] = useState<any[]>([]);
    const [volunteerExpForm] = Form.useForm();
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
    const [isShareCVModalOpen, setIsShareCVModalOpen] = useState(false);
    const [isPrivateCVModalOpen, setIsPrivateCVModalOpen] = useState(false);
    const [isPdfPreviewModalOpen, setIsPdfPreviewModalOpen] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState<number | null>(0);
    const [selectedColor, setSelectedColor] = useState<string>('#212529');
    const [languages, setLanguages] = useState();
    const [rangePickerOpenIndex, setRangePickerOpenIndex] = useState<0 | 1 | null>(null);
    const [educationRangePickerOpenIndex, setEducationRangePickerOpenIndex] = useState<
        0 | 1 | null
    >(null);
    const [volunteerRangePickerOpenIndex, setVolunteerRangePickerOpenIndex] = useState<
        0 | 1 | null
    >(null);
    const [referencePhoneCountryCode, setReferencePhoneCountryCode] = useState<CountryCode>('AM');
    const hasRecordedActivelyAlertOpenRef = useRef(false);
    const activelyAlert = useActivelyAlertModal({
        userId: authContext?.authData?.user?.id,
        isActiveSearch: !!authContext?.authData?.user?.active_search,
    });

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
        if (authContext?.authData?.user?.personal_skills) {
            const personalSkillIds = authContext.authData.user.personal_skills.map(
                (s: any) => s.skill_id,
            );
            personalSkillsForm.setFieldsValue({ personalSkills: personalSkillIds });
        }

        videoSectionForm.setFieldsValue({
            video_url: authContext?.authData?.user?.video_url,
            upload_video_text: authContext?.authData?.user?.upload_video_text,
        });
    }, [authContext, skills]);

    useEffect(() => {
        const userPersonalSkillIds =
            authContext?.authData?.user?.personal_skills?.map((s: any) => s.skill_id) || [];
        if (userPersonalSkillIds.length && skills.length) {
            const allPresent: boolean = userPersonalSkillIds.every((id: number) =>
                skills.some((s: any) => s.id === id),
            );
            if (allPresent) {
                personalSkillsForm.setFieldsValue({ personalSkills: userPersonalSkillIds });
            }
        }
    }, [authContext?.authData?.user?.personal_skills, skills]);

    useEffect(() => {
        getUserSkills().then((res: any) => {
            setUserSkills(res || []);
        });

        getHardUserSkills().then((res: any) => {
            setHardUserSkills(res || []);
        });

        getUserLanguages().then((res: any) => {
            setUserLanguages(res || []);
        });

        getReference().then((res: any) => {
            setReferenceExperience(res || []);
        });

        const languageOptions = staticLanguages.map((l) => ({
            id: l.id,
            label: l.language_title[i18n.language] || l.language_title.en,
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
        const userPersonalSkills: any[] = authContext?.authData?.user?.personal_skills || [];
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
    }, [authContext?.authData?.user?.personal_skills]);

    // AutoToggle sections if not empty
    useEffect(() => {
        const summary = authContext?.authData?.user?.summary;
        const hobbies = authContext?.authData?.user?.hobbies;
        const additional_info = authContext?.authData?.user?.additional_info;
        setExpandedSections((prev) => {
            let newState = { ...prev };
            if (summary) newState['Summary'] = true;
            if (hobbies) newState['Interests and hobbies'] = true;
            if (additional_info) newState['Additional information'] = true;
            if (workExperience.length > 0) newState['Work experience'] = true;
            if (volunteerExperience.length > 0) newState['Volunteer experience'] = true;
            if (education.length > 0) newState['Education and training'] = true;
            if (userSkills.length > 0) newState['Personal skills'] = true;
            if (hardUserSkills.length > 0) newState['Professional skills'] = true;
            if (userLanguages.length > 0) newState['Languages'] = true;
            if (referenceExperience.length > 0) newState['References'] = true;
            if (authContext?.authData.user?.video_url?.length > 0) newState['Video'] = true;
            return newState;
        });
    }, [
        authContext?.authData.user,
        workExperience,
        education,
        volunteerExperience,
        referenceExperience,
        userLanguages,
        hardSkills,
        userSkills,
    ]);

    useEffect(() => {
        setIsActivelySearching(!!authContext?.authData.user?.active_search);
    }, [authContext?.authData.user?.active_search]);

    // Sync local modal state with reusable hook
    useEffect(() => {
        if (activelyAlert.isOpen) {
            setIsActivelyAlertOpen(true);
        } else {
            setIsActivelyAlertOpen(false);
        }
    }, [activelyAlert.isOpen]);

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

    const handleRequestSkill = (values: { english: string; armenian: string; russian: string }) => {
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
            authContext?.setAuthData((prev) => ({
                ...prev,
                user: { ...prev.user!, summary },
            }));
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
            authContext?.setAuthData((prev) => ({
                ...prev,
                user: { ...prev.user!, additional_info },
            }));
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
            authContext?.setAuthData((prev) => ({
                ...prev,
                user: { ...prev.user!, hobbies },
            }));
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
console.log(authContext?.authData.user,'asdaweqwdasdsad');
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
                                rules={[
                                    { required: true, message: t('required') },
                                    { max: 200, message: t('max200') },
                                ]}
                            >
                                <Input placeholder={t('companyNamePlaceholder')} />
                            </Form.Item>
                            <Form.Item
                                name="job_title"
                                label={t('jobTitle')}
                                rules={[
                                    { required: true, message: t('required') },
                                    { max: 200, message: t('max200') },
                                ]}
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
                                rules={[
                                    {
                                        validator: async (_, value) => {
                                            if (stillWorking) {
                                                const start = Array.isArray(value)
                                                    ? value?.[0]
                                                    : value;
                                                if (start) return Promise.resolve();
                                                return Promise.reject(new Error(t('required')));
                                            }
                                            if (Array.isArray(value) && value?.[0] && value?.[1]) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error(t('required')));
                                        },
                                    },
                                ]}
                                dependencies={['still_working']}
                            >
                                {stillWorking ? (
                                    <DatePicker
                                        style={{ width: '100%' }}
                                        placeholder={t('startDate')}
                                        locale={getAntdLocale(i18n.language)}
                                        value={workExpForm.getFieldValue('period')?.[0] || null}
                                        onChange={(date) => {
                                            workExpForm.setFieldsValue({ period: [date, null] });
                                        }}
                                    />
                                ) : (
                                    <RangePicker
                                        style={{ width: '100%' }}
                                        placeholder={[t('startDate'), t('endDate')]}
                                        locale={getAntdLocale(i18n.language)}
                                        value={workExpForm.getFieldValue('period')}
                                        onChange={(dates) => {
                                            workExpForm.setFieldsValue({ period: dates });
                                        }}
                                        onCalendarChange={(_, dates) => {
                                            if (!dates[0]) setRangePickerOpenIndex(0);
                                            else if (!dates[1]) setRangePickerOpenIndex(1);
                                            else setRangePickerOpenIndex(null);
                                        }}
                                        disabledDate={(current) => {
                                            const period = workExpForm.getFieldValue('period');
                                            if (rangePickerOpenIndex === 1 && period && period[0]) {
                                                return (
                                                    current && current.isBefore(period[0], 'day')
                                                );
                                            }
                                            return false;
                                        }}
                                    />
                                )}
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
                                            const period = workExpForm.getFieldValue('period');
                                            if (e.target.checked) {
                                                workExpForm.setFieldsValue({
                                                    period: [period?.[0] || null, null],
                                                });
                                            } else {
                                                workExpForm.setFieldsValue({ period: undefined });
                                            }
                                            setTimeout(
                                                () => workExpForm.validateFields(['period']),
                                                0,
                                            );
                                        }}
                                        style={{ marginRight: 8 }}
                                    />
                                    <span>{t('stillWorking')}</span>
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
                                        config={{
                                            placeholder: t('jobDetailsPlaceholder'),
                                            toolbar: ['bulletedList', 'numberedList'],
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
                                        {t('add')}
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
                            label={t('universityOrganization')}
                            rules={[
                                { required: true, message: t('required') },
                                { max: 200, message: t('max200') },
                            ]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="degree"
                            label={t('degreeCertificate')}
                            rules={[
                                { required: true, message: t('required') },
                                { max: 200, message: t('max200') },
                            ]}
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
                            rules={[
                                {
                                    validator: async (_, value) => {
                                        if (stillStudying) {
                                            const start = Array.isArray(value) ? value?.[0] : value;
                                            if (start) return Promise.resolve();
                                            return Promise.reject(new Error(t('required')));
                                        }
                                        if (Array.isArray(value) && value?.[0] && value?.[1]) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error(t('required')));
                                    },
                                },
                            ]}
                            dependencies={['still_working']}
                        >
                            {Boolean(stillStudying) ? (
                                <DatePicker
                                    style={{ width: '100%' }}
                                    placeholder={t('startDate')}
                                    locale={getAntdLocale(i18n.language)}
                                    value={educationForm.getFieldValue('period')?.[0] || null}
                                    onChange={(date) => {
                                        educationForm.setFieldsValue({ period: [date, null] });
                                    }}
                                />
                            ) : (
                                <RangePicker
                                    style={{ width: '100%' }}
                                    placeholder={[t('startDate'), t('endDate')]}
                                    locale={getAntdLocale(i18n.language)}
                                    value={educationForm.getFieldValue('period')}
                                    onChange={(dates) => {
                                        educationForm.setFieldsValue({ period: dates });
                                    }}
                                    onCalendarChange={(_, dates) => {
                                        if (!dates[0]) setEducationRangePickerOpenIndex(0);
                                        else if (!dates[1]) setEducationRangePickerOpenIndex(1);
                                        else setEducationRangePickerOpenIndex(null);
                                    }}
                                    disabledDate={(current) => {
                                        const period = educationForm.getFieldValue('period');
                                        if (
                                            educationRangePickerOpenIndex === 1 &&
                                            period &&
                                            period[0]
                                        ) {
                                            return current && current.isBefore(period[0], 'day');
                                        }
                                        return false;
                                    }}
                                />
                            )}
                        </Form.Item>
                        <Form.Item name="still_working" valuePropName="checked" className="mb-18">
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <Checkbox
                                    checked={Boolean(stillStudying)}
                                    onChange={(e) => {
                                        setStillStudying(e.target.checked ? 1 : 0);
                                        const period = educationForm.getFieldValue('period');
                                        if (e.target.checked) {
                                            educationForm.setFieldsValue({
                                                period: [period?.[0] || null, null],
                                            });
                                        } else {
                                            educationForm.setFieldsValue({ period: undefined });
                                        }
                                        setTimeout(
                                            () => educationForm.validateFields(['period']),
                                            0,
                                        );
                                    }}
                                    style={{ marginRight: 8 }}
                                />
                                <span>{t('stillStudying')}</span>
                            </div>
                        </Form.Item>
                        <Form.Item name="education_details" label={t('educationDetails')}>
                            <div className={isDark() ? 'ckeditor-dark' : ''}>
                                <CKEditor
                                    editor={ClassicEditor as any}
                                    data={educationForm.getFieldValue('education_details')}
                                    onChange={(event: any, editor: any) => {
                                        const data = editor.getData();
                                        educationForm.setFieldValue('education_details', data);
                                    }}
                                    config={{
                                        placeholder: t('educationDetailsPlaceholder'),
                                        toolbar: ['bulletedList', 'numberedList'],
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
                                    {t('add')}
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
                                rules={[
                                    { required: true, message: t('required') },
                                    { max: 200, message: t('max200') },
                                ]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="job_title"
                                label={t('jobTitle')}
                                rules={[
                                    { required: true, message: t('required') },
                                    { max: 200, message: t('max200') },
                                ]}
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
                                rules={[
                                    {
                                        validator: async (_, value) => {
                                            if (stillWorking) {
                                                const start = Array.isArray(value)
                                                    ? value?.[0]
                                                    : value;
                                                if (start) return Promise.resolve();
                                                return Promise.reject(new Error(t('required')));
                                            }
                                            if (Array.isArray(value) && value?.[0] && value?.[1]) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error(t('required')));
                                        },
                                    },
                                ]}
                                dependencies={['still_working']}
                            >
                                {Boolean(stillWorking) ? (
                                    <DatePicker
                                        style={{ width: '100%' }}
                                        placeholder={t('startDate')}
                                        locale={getAntdLocale(i18n.language)}
                                        value={volunteerForm.getFieldValue('period')?.[0] || null}
                                        onChange={(date) => {
                                            volunteerForm.setFieldsValue({ period: [date, null] });
                                        }}
                                    />
                                ) : (
                                    <RangePicker
                                        style={{ width: '100%' }}
                                        placeholder={[t('startDate'), t('endDate')]}
                                        locale={getAntdLocale(i18n.language)}
                                        value={volunteerForm.getFieldValue('period')}
                                        onChange={(dates) => {
                                            volunteerForm.setFieldsValue({ period: dates });
                                        }}
                                        onCalendarChange={(_, dates) => {
                                            if (!dates[0]) setVolunteerRangePickerOpenIndex(0);
                                            else if (!dates[1]) setVolunteerRangePickerOpenIndex(1);
                                            else setVolunteerRangePickerOpenIndex(null);
                                        }}
                                        disabledDate={(current) => {
                                            const period = volunteerForm.getFieldValue('period');
                                            if (
                                                volunteerRangePickerOpenIndex === 1 &&
                                                period &&
                                                period[0]
                                            ) {
                                                return (
                                                    current && current.isBefore(period[0], 'day')
                                                );
                                            }
                                            return false;
                                        }}
                                    />
                                )}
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
                                            const period = volunteerForm.getFieldValue('period');
                                            if (e.target.checked) {
                                                volunteerForm.setFieldsValue({
                                                    period: [period?.[0] || null, null],
                                                });
                                            } else {
                                                volunteerForm.setFieldsValue({ period: undefined });
                                            }
                                            setTimeout(
                                                () => volunteerForm.validateFields(['period']),
                                                0,
                                            );
                                        }}
                                        style={{ marginRight: 8 }}
                                    />
                                    <span>{t('stillWorking')}</span>
                                </div>
                            </Form.Item>
                            <Form.Item name="description" label={t('volunteerDetails')}>
                                <div className={isDark() ? 'ckeditor-dark' : ''}>
                                    <CKEditor
                                        editor={ClassicEditor as any}
                                        data={volunteerForm.getFieldValue('description')}
                                        onChange={(event, editor) => {
                                            const data = editor.getData();
                                            volunteerForm.setFieldValue('description', data);
                                        }}
                                        config={{
                                            placeholder: t('volunteerDetailsPlaceholder'),
                                            toolbar: ['bulletedList', 'numberedList'],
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
                                        {t('add')}
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </>
                );
            case 'Professional skills':
                return (
                    <SkillsForm
                        hardSkills={hardSkills}
                        onCancel={() => {
                            handleSectionCancel('Professional skills');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Professional skills']: false,
                            }));
                        }}
                        turnEditin={hardUserSkills.length === 0 ? true : false}
                    />
                );
            case 'Personal skills':
                return (
                    <PersonalSkillsForm
                        skills={skills}
                        personalSkillsForm={personalSkillsForm}
                        isRequestModalOpen={isRequestModalOpen}
                        setIsRequestModalOpen={setIsRequestModalOpen}
                        handleRequestSkill={handleRequestSkill}
                        handleCancel={handleCancel}
                        onCancel={() => {
                            handleSectionCancel('Personal skills');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Personal skills']: false,
                            }));
                        }}
                        turnEditin={userSkills.length === 0 ? true : false}
                    />
                );
            case 'Languages':
                return (
                    <LanguageForm
                        onCancel={() => {
                            handleSectionCancel('Languages');
                            setExpandedSections((prev) => ({
                                ...prev,
                                ['Languages']: false,
                            }));
                        }}
                        languageOptions={languages}
                        turnEditin={userLanguages.length === 0 ? true : false}
                    />
                );
            case 'Video':
                return (
                    <VideoForm
                        videoSectionForm={videoSectionForm}
                        videoUrl={authContext?.authData?.user?.video_url}
                        videoText={authContext?.authData?.user?.upload_video_text}
                        onSave={async ({ video_url, upload_video_text }) => {
                            try {
                                await updateUserInfo({ video_url, upload_video_text });
                                authContext?.setAuthData((prev) => ({
                                    ...prev,
                                    user: prev.user
                                        ? { ...prev.user, video_url, upload_video_text }
                                        : prev.user,
                                }));
                                message.success(t('success'));
                            } catch (error: any) {
                                const errorString = error.toString().replace('Error: ', '');
                                const parsedError = JSON.parse(errorString);
                                message.error(parsedError[0]?.message || t('error'));

                                throw error;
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
                    />
                ) : (
                    <>
                        <Text className="d-flex mb-18">{t('referenceTitle')}</Text>
                        <Form
                            form={referenceForm}
                            layout="vertical"
                            onFinish={handleReferenceExperienceSubmit}
                        >
                            <Form.Item
                                name="first_name"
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
                                name="company"
                                label={t('companyName')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="position"
                                label={t('position')}
                                rules={[{ required: true, message: t('required') }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="email"
                                label={t('email')}
                                rules={[
                                    { required: true, message: t('required') },
                                    { type: 'email', message: t('validEmail') },
                                ]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="phone"
                                label={t('phoneNumber')}
                                rules={[
                                    { required: true, message: t('required') },
                                    {
                                        validator: async (_, value) => {
                                            try {
                                                await phoneValidationRule(
                                                    referencePhoneCountryCode,
                                                ).validator(_, value);
                                            } catch {
                                                return Promise.reject(new Error(t('validPhone')));
                                            }
                                        },
                                    },
                                ]}
                            >
                                <PhoneInput
                                    className={styles.minWidthInput}
                                    countryCode={referencePhoneCountryCode}
                                    onCountryChange={(newCode) =>
                                        setReferencePhoneCountryCode(newCode)
                                    }
                                    placeholder={t('enterPhoneNumber')}
                                />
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
                                        {t('add')}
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
        setIsProfileModalOpen(false);
    };

    const handleShareCVClick = () => {
        if (authContext?.authData?.user?.is_private) {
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

    const switchAction = async () => {
        const completeness = (user as any)?.completeness ?? maxCompleteness;
        const numericCompleteness = typeof completeness === 'number' ? completeness : 0;
        if (!isActivelySearching) {
            if (numericCompleteness < 70) {
                setIsLowCompletenessModalOpen(true);
                return;
            }
            // open reusable hide-companies modal locally
            setInitialHiddenCompanies(
                (authContext?.authData?.user?.hidden_companies || []).map((c: any) => String(c.id)),
            );
            setIsActivateBadgeInfoOpen(true);
            try {
                await changeActiveSearch({ active_search: 1 });
                setIsActivelySearching(true);
                authContext?.setAuthData((prev) => ({
                    ...prev,
                    user: { ...prev.user!, active_search: true },
                }));
            } catch (e) {
                message.error(t('error'));
            }
        } else {
            try {
                await changeActiveSearch({ active_search: 0 });
                setIsActivelySearching(false);
                authContext?.setAuthData((prev) => ({
                    ...prev,
                    user: { ...prev.user!, active_search: false },
                }));
            } catch (e) {
                message.error(t('error'));
            }
        }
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
            phone:
                values.phone && !values.phone.startsWith('+')
                    ? `+${getCountryCallingCode(referencePhoneCountryCode)}${values.phone.replace(/[^0-9]/g, '')}`
                    : values.phone,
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
    const [customColor, setCustomColor] = useState<string | null>(null);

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
                </div>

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
                            icon={<ShareAltOutlined />}
                            onClick={handleShareCVClick}
                        >
                            <Text>{t('shareCV')}</Text>
                        </Button>
                        <Button
                            size="small"
                            type="text"
                            onClick={() => setIsPreviewModalOpen(true)}
                            icon={<DownloadOutlined />}
                        >
                            {t('downloadMyCV')}
                        </Button>
                        <Link to={getInternalUrl('preview')}>
                            <Button size="small" type="text" icon={<EyeOutlined />}>
                                {t('preview')}
                            </Button>
                        </Link>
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
                isPrivate={authContext?.authData?.user?.is_private || false}
            />

            {/* Modal: completeness < 70 */}
            <Modal
                open={isLowCompletenessModalOpen}
                onCancel={() => setIsLowCompletenessModalOpen(false)}
                title={<Text style={{ fontWeight: 600 }}>{t('activelyMinusTitle')}</Text>}
                footer={[
                    <Button key="cancel" onClick={() => setIsLowCompletenessModalOpen(false)}>
                        {t('cancel')}
                    </Button>,
                    <Button
                        key="complete"
                        type="primary"
                        onClick={() => setIsLowCompletenessModalOpen(false)}
                    >
                        {t('CompleteMyCV')}
                    </Button>,
                ]}
            >
                <div>
                    <Text className="d-block">{t('activelyMinusDesc')}</Text>
                    <div className={styles.activelyImg}>
                        <img
                            src={isDark() ? Images.actively70minusDark : Images.actively70minus}
                        ></img>
                    </div>
                </div>
            </Modal>

            {/* Modal: global promo (no footer) */}
            <Modal
                open={isActivelyAlertOpen}
                onCancel={() => {
                    setIsActivelyAlertOpen(false);
                    activelyAlert.close();
                    hasRecordedActivelyAlertOpenRef.current = false;
                }}
                footer={[
                    <Button
                        key="hide"
                        type="primary"
                        onClick={() => {
                            setIsActivelyAlertOpen(false);
                        }}
                    >
                        {t('activateNow')}
                    </Button>,
                ]}
                title={<Text style={{ fontWeight: 600 }}>{t('activelyAlertTitle')}</Text>}
            >
                <div>
                    <Text className="d-block">{t('activelyAlertDesc')}</Text>
                    <div className={styles.activelyImg}>
                        <img
                            className="mt-18"
                            src={isDark() ? Images.activelyAlertDark : Images.activelyAlert}
                        />
                    </div>
                </div>
            </Modal>

            {/* Modal: info after activate (>= 70) */}
            <Modal
                open={isActivateBadgeInfoOpen}
                onCancel={() => setIsActivateBadgeInfoOpen(false)}
                title={<Text style={{ fontWeight: 600 }}>{t('activelyPlusTitle')}</Text>}
                footer={[
                    <Button key="cancel" onClick={() => setIsActivateBadgeInfoOpen(false)}>
                        {t('cancel')}
                    </Button>,
                    <Button
                        key="hide"
                        type="primary"
                        onClick={() => {
                            setIsActivateBadgeInfoOpen(false);
                            setIsHideCompaniesModalOpen(true);
                        }}
                    >
                        {t('hide')}
                    </Button>,
                ]}
            >
                <div>
                    <Text className="d-block">{t('activelyPlusDesc')}</Text>
                    <div className={styles.activelyImg}>
                        <img src={isDark() ? Images.actively70plusDark : Images.actively70plus} />
                    </div>
                </div>
            </Modal>

            {/* Modal: choose companies to hide from */}
            <HideActivelyModal
                open={isHideCompaniesModalOpen}
                onCancel={() => setIsHideCompaniesModalOpen(false)}
                initialSelectedCompanies={initialHiddenCompanies}
                onSuccess={(ids) => {
                    setInitialHiddenCompanies(ids);
                }}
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
