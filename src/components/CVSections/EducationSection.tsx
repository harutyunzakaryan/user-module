import React, { useState } from 'react';
import {
    Button,
    Typography,
    Space,
    Form,
    Input,
    DatePicker,
    Card,
    Popconfirm,
    Checkbox,
} from '@hkarapetyan/react-component';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import '../../locales/dayjs/hy';
import '../../locales/dayjs/ru';
import styles from './Education.module.css';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientApi } from '../../api/clientApi';
import { Images } from '../../assets/images';
import ruRU from 'antd/es/date-picker/locale/ru_RU';
import enUS from 'antd/es/date-picker/locale/en_US';
import enAM from 'antd/es/date-picker/locale/az_AZ';
import message from '../../components/Message';
const { RangePicker } = DatePicker;
const { Text } = Typography;

export interface EducationItem {
    id: number;
    university_title: string;
    degree: string;
    location: string;
    start_date: string;
    end_date: string;
    still_working: number;
    education_details: string;
}

interface EducationSectionProps {
    education: EducationItem[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
    onDelete?: (id: number) => void;
    previewMode?: boolean;
}

const EducationSection: React.FC<EducationSectionProps> = ({
    education,
    onEdit,
    onAdd,
    onDelete,
    previewMode = false,
}) => {
    const { t, i18n } = useTranslation();
    React.useEffect(() => {
        dayjs.locale(i18n.language === 'am' ? 'hy' : i18n.language);
    }, [i18n.language]);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [form] = Form.useForm();
    const [details, setDetails] = useState('');
    const { isDark } = useThemeMode();
    const [stillWorking, setStillWorking] = useState(0);
    const { createEducation, updateEducation, deleteEducation } = useClientApi();
    const [rangePickerOpenIndex, setRangePickerOpenIndex] = useState<0 | 1 | null>(null);

    const handleEdit = (index: number) => {
        const edu = education[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            university_title: edu.university_title,
            degree: edu.degree,
            location: edu.location,
            period: [dayjs(edu.start_date), edu.end_date ? dayjs(edu.end_date) : null],
            still_working: edu.still_working ? 1 : 0,
            education_details: edu.education_details,
        });
        setDetails(edu.education_details);
        setStillWorking(edu.still_working ? 1 : 0);
    };

    const handleSubmit = async (values: any) => {
        if (!values.period || !values.period[0]) {
            form.setFields([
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
            still_working: stillWorking,
            education_details: details,
        };
        if (editingIndex !== null && onEdit) {
            try {
                const id = education[editingIndex]?.id;
                if (id) {
                    await updateEducation({ ...formattedEdu, id });
                    message.success(t('success'));
                }
                onEdit(editingIndex);
            } catch (e) {
                message.error(t('error'));
                console.log('Failed to update education', e);
            }
        } else {
            try {
                await createEducation(formattedEdu);
                message.success(t('success'));
                if (onAdd) onAdd();
            } catch (e) {
                message.error(t('error'));
                console.log('Failed to create education', e);
            }
        }
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
        setDetails('');
        setStillWorking(0);
    };

    const handleDelete = (index: number) => {
        const id = education[index]?.id;
        if (id && onDelete) {
            onDelete(id);
        }
    };

    const getAntdLocale = (lang: string) => {
        if (lang === 'ru') return ruRU;
        if (lang === 'am') return enAM;
        return enUS;
    };

    const calculateDuration = (start_date: string, end_date: string) => {
        const start = new Date(start_date);
        const end = new Date(end_date);
        let months =
            (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
        if (end.getDate() < start.getDate()) months--;
        if (months <= 0) return '';
        const years = Math.floor(months / 12);
        const remMonths = months % 12;
        let parts = [];
        if (years > 0) {
            let yearStr = t('year', { count: years });
            if (!/\d/.test(yearStr)) yearStr = `${years} ${yearStr}`;
            parts.push(yearStr);
        }
        if (remMonths > 0) {
            let monthStr = t('month', { count: remMonths });
            if (!/\d/.test(monthStr)) monthStr = `${remMonths} ${monthStr}`;
            parts.push(monthStr);
        }
        return parts.join(' ');
    };

    const renderForm = () => (
        <>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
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
                    rules={[
                        { required: true, message: t('required') },
                        { max: 200, message: t('max200') },
                    ]}
                    name="degree"
                    label={t('degreeCertificate')}
                >
                    <Input />
                </Form.Item>
                <Form.Item name="location" label={t('location')}>
                    <Input />
                </Form.Item>
                <Form.Item
                    name="period"
                    label={t('date')}
                    rules={[
                        {
                            validator: async (_, value) => {
                                if (stillWorking) {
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
                    {stillWorking ? (
                        <DatePicker
                            style={{ width: '100%' }}
                            placeholder={t('startDate')}
                            locale={getAntdLocale(i18n.language)}
                            value={form.getFieldValue('period')?.[0] || null}
                            onChange={(date) => {
                                form.setFieldsValue({ period: [date, null] });
                            }}
                        />
                    ) : (
                        <RangePicker
                            style={{ width: '100%' }}
                            placeholder={[t('startDate'), t('endDate')]}
                            locale={getAntdLocale(i18n.language)}
                            value={form.getFieldValue('period')}
                            onChange={(dates) => {
                                form.setFieldsValue({ period: dates });
                            }}
                            onCalendarChange={(_, dates) => {
                                if (!dates[0]) setRangePickerOpenIndex(0);
                                else if (!dates[1]) setRangePickerOpenIndex(1);
                                else setRangePickerOpenIndex(null);
                            }}
                            disabledDate={(current) => {
                                const period = form.getFieldValue('period');
                                if (rangePickerOpenIndex === 1 && period && period[0]) {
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
                            checked={!!stillWorking}
                            onChange={(e) => {
                                setStillWorking(e.target.checked ? 1 : 0);
                                const period = form.getFieldValue('period');
                                if (e.target.checked) {
                                    form.setFieldsValue({ period: [period?.[0] || null, null] });
                                } else {
                                    form.setFieldsValue({ period: undefined });
                                }
                                setTimeout(() => form.validateFields(['period']), 0);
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
                            data={details}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setDetails(data);
                                form.setFieldsValue({ education_details: data });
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
                            onClick={() => {
                                setEditingIndex(null);
                                setIsCreating(false);
                                form.resetFields();
                            }}
                        >
                            {t('cancel')}
                        </Button>
                        <Button type="primary" htmlType="submit">
                            {editingIndex !== null ? t('save') : t('add')}
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </>
    );

    if (editingIndex !== null || isCreating) {
        return renderForm();
    }

    return (
        <div className={styles.container}>
            {education.map((edu, index) => (
                <div key={edu.id} className={styles.educationItem}>
                    <div className={styles.imageContainer}>
                        <div className={styles.placeholder}>
                            <img
                                src={isDark() ? Images.educationDark : Images.education}
                                alt="Company"
                            />
                        </div>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div className={styles.educationBlock}>
                                <Text strong className={styles.degree}>
                                    {edu.degree}
                                </Text>
                                <Text type="secondary" className={styles.university}>
                                    {edu.university_title}
                                </Text>
                                <Text type="secondary" className={styles.location}>
                                    {edu.location}
                                </Text>
                                <Text type="secondary" className={styles.duration}>
                                    {dayjs(edu.start_date)
                                        .locale(i18n.language === 'am' ? 'hy' : i18n.language)
                                        .format('MMMM YYYY')}{' '}
                                    -{' '}
                                    {edu.end_date
                                        ? dayjs(edu.end_date)
                                              .locale(i18n.language === 'am' ? 'hy' : i18n.language)
                                              .format('MMMM YYYY')
                                        : t('present')}{' '}
                                    {(() => {
                                        const duration = calculateDuration(
                                            edu.start_date,
                                            edu.end_date ? edu.end_date : new Date().toISOString(),
                                        );
                                        return duration ? `(${duration})` : '';
                                    })()}
                                </Text>
                                <Text type="secondary" strong>
                                    {t('educationDetails')} :
                                </Text>
                                <Text type="secondary" className={styles.details}>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: edu.education_details || '',
                                        }}
                                    />
                                </Text>
                            </div>
                            {!previewMode && (
                                <Space>
                                    <Popconfirm
                                        title={
                                            <span
                                                dangerouslySetInnerHTML={{
                                                    __html: t('confirmDelete'),
                                                }}
                                            />
                                        }
                                        onConfirm={() => handleDelete(index)}
                                        okText={t('yes')}
                                        cancelText={t('no')}
                                    >
                                        <Button type="text" icon={<DeleteOutlined />} />
                                    </Popconfirm>
                                    <Button
                                        type="text"
                                        icon={<EditOutlined />}
                                        onClick={() => handleEdit(index)}
                                    />
                                </Space>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            {!previewMode && (
                <Button
                    type="dashed"
                    block
                    onClick={() => setIsCreating(true)}
                    className={styles.addButton}
                >
                    + {t('add')}
                </Button>
            )}
        </div>
    );
};

export default EducationSection;
