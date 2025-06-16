import React, { useState, useEffect } from 'react';
import {
    Input,
    Button,
    Form,
    Space,
    Typography,
    message,
    List,
    Popconfirm,
    Collapse,
} from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { useThemeToken } from '../../hooks/useThemeToken';
import Heading from '../../components/Heading';
import { EditOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import NoData from '../../components/EmptyData/NoData';
import { Images } from '../../assets/images';
import styles from './Letters.module.css';
import { useClientApi } from '../../api/clientApi';
import { Loading } from '../../components/Loading/Loading';

const { TextArea } = Input;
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
    const [form] = Form.useForm();
    const [messageApi] = message.useMessage();
    const [letters, setLetters] = useState<Letter[]>([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [expandedLetter, setExpandedLetter] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const { getCoverLetters, removeCoverLetters, updateCoverLetters, createCoverLetters } =
        useClientApi();
    const getLetters = async () => {
        setLoading(true);
        try {
            const response = (await getCoverLetters()) as Letter[];
            setLetters(response);
        } catch (error) {
            messageApi.error(t('failedToFetchLetters'));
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
        messageApi.info(t('formCleared'));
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
            messageApi.success(t('coverLetterSaved'));
            setShowForm(false);
            form.resetFields();
        } catch (error) {
            messageApi.error(t('validationFailed'));
            console.error('Form validation failed:', error);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await removeCoverLetters(Number(id));
            await getLetters();
            messageApi.success(t('letterDeleted'));
        } catch (error) {
            console.error('Delete error:', error);
            messageApi.error(t('deleteFailed'));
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
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                },
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50'],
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
                                }}
                            />
                            <Popconfirm
                                title={t('deleteLetter')}
                                description={t('deleteLetterConfirm')}
                                onConfirm={() => handleDelete(letter.id)}
                                okText={t('yes')}
                                cancelText={t('no')}
                            >
                                <Button type="text" icon={<DeleteOutlined />} />
                            </Popconfirm>
                        </Space>
                    </div>
                    <div className={styles.letterContent}>
                        {expandedLetter === letter.id ? (
                            <Collapse
                                activeKey={expandedLetter}
                                onChange={() => setExpandedLetter(null)}
                                bordered={false}
                                style={{ background: 'transparent' }}
                            >
                                <Panel header={truncateContent(letter.description)} key={letter.id}>
                                    <Text style={{ color: token.colorTextSecondary }}>
                                        {letter.description}
                                    </Text>
                                </Panel>
                            </Collapse>
                        ) : (
                            <>
                                <Text style={{ color: token.colorTextSecondary }}>
                                    {truncateContent(letter.description)}
                                </Text>
                                {letter.description.length > 200 && (
                                    <Link onClick={() => setExpandedLetter(letter.id)}>
                                        <Text className={styles.viewMore}>{t('viewMore')}</Text>
                                    </Link>
                                )}
                            </>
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
                    <Form form={form} layout="vertical" validateTrigger={['onChange', 'onBlur']}>
                        <Form.Item name="id" hidden>
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label={t('coverLetterTitle')}
                            name="name"
                            rules={[
                                { required: true, message: t('required') },
                                { min: 3, message: t('tooShort') },
                                { max: 100, message: t('tooLong') },
                                { whitespace: true, message: t('notEmpty') },
                            ]}
                            validateFirst
                        >
                            <Input maxLength={100} showCount />
                        </Form.Item>

                        <Form.Item
                            label={t('coverLetterContent')}
                            name="description"
                            rules={[
                                { required: true, message: t('required') },
                                { min: 50, message: t('tooShort') },
                                { max: 5000, message: t('tooLong') },
                                { whitespace: true, message: t('notEmpty') },
                                {
                                    validator: async (_, value) => {
                                        if (value && value.split(/\s+/).length < 10) {
                                            throw new Error(t('coverLetterNeedMoreWords'));
                                        }
                                    },
                                },
                            ]}
                            validateFirst
                        >
                            <TextArea
                                autoSize={{ minRows: 8, maxRows: 16 }}
                                maxLength={5000}
                                showCount
                            />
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
                        onClick={() => setShowForm(true)}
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
