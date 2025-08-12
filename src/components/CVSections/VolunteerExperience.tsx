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
import styles from './WorkExperience.module.css';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useThemeMode } from '../../context/ThemeContext';
import { useClientApi } from '../../api/clientApi';
import ruRU from 'antd/es/date-picker/locale/ru_RU';
import enUS from 'antd/es/date-picker/locale/en_US';
import enAM from 'antd/es/date-picker/locale/az_AZ';
import message from '../../components/Message';
const { RangePicker } = DatePicker;
const { Text } = Typography;

interface VolunteerExperienceItem {
    id?: number;
    company_title: string;
    job_title: string;
    location: string;
    start_date: string;
    end_date: string | null;
    responsibilities: string;
    company_image?: string;
    still_working?: 0 | 1;
}

interface VolunteerExperienceProps {
    volunteerExperience: VolunteerExperienceItem[];
    onEdit?: (index: number) => void;
    onAdd?: () => void;
    onDelete?: (id: number) => void;
    previewMode?: boolean;
}

const VolunteerExperience: React.FC<VolunteerExperienceProps> = ({
    volunteerExperience,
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
    const [description, setDescription] = useState('');
    const { isDark } = useThemeMode();
    const { createVolunteer, updateVolunteer, deleteVolunteer } = useClientApi();
    const [stillWorking, setStillWorking] = useState<0 | 1>(0);
    const [rangePickerOpenIndex, setRangePickerOpenIndex] = useState<0 | 1 | null>(null);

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

    const handleEdit = (index: number) => {
        const exp = volunteerExperience[index];
        setEditingIndex(index);
        setIsCreating(false);
        form.setFieldsValue({
            company_title: exp.company_title,
            job_title: exp.job_title,
            location: exp.location,
            period: [dayjs(exp.start_date), exp.end_date ? dayjs(exp.end_date) : null],
            responsibilities: exp.responsibilities,
            still_working: exp.still_working ? 1 : 0,
        });
        setDescription(exp.responsibilities);
        setStillWorking(exp.still_working ? 1 : 0);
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

        const formattedExp = {
            company_title: values.company_title,
            job_title: values.job_title,
            location: values.location,
            start_date: values.period[0].format('YYYY-MM-DD'),
            end_date: stillWorking ? null : values.period[1].format('YYYY-MM-DD'),
            responsibilities: description,
            job_responsibilities: description,
            still_working: stillWorking,
            isVolunteer: 1,
        };
        if (editingIndex !== null && onEdit) {
            try {
                const id = volunteerExperience[editingIndex]?.id;
                if (id) {
                    await updateVolunteer({ ...formattedExp, id });
                    message.success(t('success'));
                }
                onEdit(editingIndex);
            } catch (e) {
                message.error(t('error'));
                console.log('Failed to update volunteer experience', e);
            }
        } else {
            try {
                await createVolunteer(formattedExp);
                message.success(t('success'));
                if (onAdd) onAdd();
            } catch (e) {
                message.error(t('error'));
                console.log('Failed to create volunteer experience', e);
            }
        }
        setEditingIndex(null);
        setIsCreating(false);
        form.resetFields();
        setDescription('');
        setStillWorking(0);
    };

    const handleDelete = (index: number) => {
        const id = volunteerExperience[index]?.id;
        if (id && onDelete) {
            onDelete(id);
        }
    };

    const renderForm = () => (
        <>
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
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
                        <span>{t('stillWorking')}</span>
                    </div>
                </Form.Item>
                <Form.Item
                    name="responsibilities"
                    label={t('jobDetails')}
                    rules={[{ required: true, message: t('required') }]}
                >
                    <div className={isDark() ? 'ckeditor-dark' : ''}>
                        <CKEditor
                            editor={ClassicEditor as any}
                            data={description}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setDescription(data);
                                form.setFieldsValue({ responsibilities: data });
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
                            onClick={() => {
                                setEditingIndex(null);
                                setIsCreating(false);
                                form.resetFields();
                                setDescription('');
                                setStillWorking(0);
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
            {volunteerExperience.map((exp, index) => (
                <div key={index} className={styles.experienceItem}>
                    <div className={styles.imageContainer}>
                        <div className={styles.placeholder}>
                            <img src={exp.company_image} alt="Company" />
                        </div>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.header}>
                            <div>
                                <Text strong className={styles.jobTitle}>
                                    {exp.job_title}
                                </Text>
                                <Text type="secondary" className={styles.location}>
                                    {exp.company_title}
                                </Text>
                                <Text type="secondary" className={styles.location}>
                                    {exp.location}
                                </Text>
                                <Text type="secondary" className={styles.duration}>
                                    {dayjs(exp.start_date)
                                        .locale(i18n.language === 'am' ? 'hy' : i18n.language)
                                        .format('MMMM YYYY')}{' '}
                                    -{' '}
                                    {exp.end_date
                                        ? dayjs(exp.end_date)
                                              .locale(i18n.language === 'am' ? 'hy' : i18n.language)
                                              .format('MMMM YYYY')
                                        : t('present')}{' '}
                                    {(() => {
                                        const duration = calculateDuration(
                                            exp.start_date,
                                            exp.end_date ? exp.end_date : new Date().toISOString(),
                                        );
                                        return duration ? `(${duration})` : '';
                                    })()}
                                </Text>
                                <Text type="secondary" strong className={styles.location}>
                                    {t('jobDetails')} :
                                </Text>
                                <Text type="secondary" className={styles.details}>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: exp.responsibilities || '',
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
                                        <Button
                                            type="text"
                                            icon={<DeleteOutlined />}
                                            style={{ marginLeft: 8 }}
                                        />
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

export default VolunteerExperience;
