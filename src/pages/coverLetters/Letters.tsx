import React, { useState, useEffect } from 'react';
import {
    Input,
    Button,
    Form,
    Space,
    Typography,
    List,
    Popconfirm,
    Collapse,
    Grid,
} from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useThemeMode } from '../../context/ThemeContext';
import Heading from '../../components/Heading';
import { EditOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import NoData from '../../components/EmptyData';
import { Images } from '../../assets/images';
import styles from './Letters.module.css';
import { useClientApi } from '../../api/clientApi';
import { Loading } from '../../components/Loading';
import message from '../../components/Message';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
const { useBreakpoint } = Grid;
const { Text, Link } = Typography;
const { Panel } = Collapse;

interface Letter {
    id: string;
    name: string;
    description: string;
}

type CoverLetterParams = {
    id?: string | number;
    name: string;
    description: string;
    [key: string]: string | number | boolean | undefined;
};

const Letters: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const { algorithm, isDark } = useThemeMode();
    const [form] = Form.useForm();
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const [letters, setLetters] = useState<Letter[]>([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [expandedLetter, setExpandedLetter] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const { getCoverLetters, removeCoverLetters, updateCoverLetters, createCoverLetters } =
        useClientApi();
    const scrollToTop = useScrollToTop();
    const scrollToForm = useScrollToTop('#coverLetterForm');
    const getLetters = async () => {
        setLoading(true);
        try {
            const response = (await getCoverLetters()) as Letter[];
            setLetters(response);
        } catch (error) {
            message.error(t('error'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getLetters();
    }, []);

    const handleCancel = () => {
        form.resetFields();
        setShowForm(false);
    };

    const handleSave = async () => {
        try {
            const values = await form.validateFields();
            const params: CoverLetterParams = {
                name: values.name,
                description: values.description,
            };

            if (form.getFieldValue('id')) {
                params.id = form.getFieldValue('id');
                await updateCoverLetters(params);
            } else {
                await createCoverLetters(params);
            }

            await getLetters();
            message.success(t('success'));
            setShowForm(false);
            form.resetFields();
        } catch (error: any) {
            if (error && error.errorFields) return;
            message.error(t('error'));
            console.error('Form validation failed:', error);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await removeCoverLetters(Number(id));
            await getLetters();
            message.success(t('success'));
        } catch (error) {
            console.error('Delete error:', error);
            message.error(t('error'));
        }
    };

    const truncateContent = (description: string, maxLength: number = 200) => {
        if (description.length <= maxLength) return description;
        return `${description.substring(0, maxLength)}...`;
    };

    const renderLettersList = () => (
        <List
            itemLayout="vertical"
            dataSource={letters}
            pagination={{
                current: currentPage,
                pageSize: pageSize,
                onChange: (page, size) => {
                    setCurrentPage(page);
                    setPageSize(size || 10);
                    scrollToTop();
                },
                locale: { items_per_page: t('tablePageSelect') },
                showSizeChanger: false,
                pageSizeOptions: ['10', '20', '50'],
                style: isSmallScreen
                    ? {
                          display: 'flex',
                          justifyContent: 'center',
                          marginTop: '16px',
                          marginBottom: '16px',
                      }
                    : undefined,
            }}
            renderItem={(letter) => (
                <div className="mb-20">
                    <div className={styles.letterHead}>
                        <Text strong>{letter.name}</Text>
                        <Space>
                            <Button
                                type="text"
                                icon={<EditOutlined />}
                                onClick={() => {
                                    form.setFieldsValue(letter);
                                    setShowForm(true);
                                    scrollToForm();
                                }}
                            />
                            <Popconfirm
                                title={
                                    <span
                                        dangerouslySetInnerHTML={{ __html: t('confirmDelete') }}
                                    />
                                }
                                onConfirm={() => handleDelete(letter.id)}
                                okText={t('yes')}
                                cancelText={t('no')}
                            >
                                <Button type="text" icon={<DeleteOutlined />} />
                            </Popconfirm>
                        </Space>
                    </div>
                    <div className={styles.letterContent}>
                        <Text style={{ color: token.colorTextSecondary }}>
                            {
                                expandedLetter === letter.id
                                    ? <span dangerouslySetInnerHTML={{ __html: letter.description }} />
                                    : <span dangerouslySetInnerHTML={{ __html: truncateContent(letter.description) }} />
                            }
                        </Text>
                        {letter.description.length > 200 && (
                            <Link
                                onClick={() =>
                                    setExpandedLetter(
                                        expandedLetter === letter.id ? null : letter.id,
                                    )
                                }
                            >
                                <Text className={styles.viewMore}>
                                    {expandedLetter === letter.id ? '' : t('viewMore')}
                                </Text>
                            </Link>
                        )}
                    </div>
                </div>
            )}
        />
    );

    const renderContent = () => {
        if (loading) {
            return <Loading />;
        }

        if (!letters?.length && !showForm) {
            return (
                <NoData
                    icon={Images.mailOutlined}
                    message={t('noCoverLetters')}
                    buttonText={t('addCoverLetter')}
                    onButtonClick={() => setShowForm(true)}
                    showButton
                />
            );
        }

        if (showForm) {
            return (
                <div>
                    <Form
                        id="coverLetterForm"
                        form={form}
                        layout="vertical"
                        validateTrigger={['onChange', 'onBlur']}
                    >
                        <Form.Item name="id" hidden>
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label={t('coverLetterTitle')}
                            name="name"
                            rules={[
                                { required: true, message: t('required') },
                                { whitespace: true, message: t('notEmpty') },
                            ]}
                            validateFirst
                        >
                            <Input maxLength={100} showCount />
                        </Form.Item>

                        <Form.Item
                            label={t('coverLetterContent')}
                            name="description"
                            rules={[{ required: true, message: t('required') }]}
                            validateFirst
                        >
                            <div className={isDark() ? 'ckeditor-dark' : ''}>
                                <CKEditor
                                    editor={ClassicEditor as any}
                                    data={form.getFieldValue('description')}
                                    onChange={(event, editor) => {
                                        const data = editor.getData();
                                        form.setFieldValue('description', data);
                                        form.validateFields(['description']);
                                    }}
                                />
                            </div>
                        </Form.Item>

                        <Form.Item>
                            <Space className={styles.formButtons}>
                                <Button onClick={handleCancel}>{t('cancel')}</Button>
                                <Button type="primary" onClick={handleSave}>
                                    {t('save')}
                                </Button>
                            </Space>
                        </Form.Item>
                    </Form>
                </div>
            );
        }

        return (
            <div>
                {renderLettersList()}
                <div className="my-10">
                    <Button
                        type="default"
                        icon={<PlusOutlined />}
                        className={`${styles.addButton}`}
                        onClick={() => {
                            setShowForm(true);
                            scrollToForm();
                        }}
                    >
                        {t('addCoverLetter')}
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('myCoverLetters')}</Heading>
            {renderContent()}
        </div>
    );
};

export default Letters;
