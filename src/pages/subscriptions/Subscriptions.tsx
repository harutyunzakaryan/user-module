import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Row,
    Col,
    Typography,
    Table,
    Grid,
    Popconfirm,
    Button,
    Space,
} from '@hkarapetyan/react-component';
import { Images } from '../../assets/images';
import { useModal } from '../../context/ModalContext';
import { useClientApi } from '../../api/clientApi';
import { useThemeToken } from '../../hooks/useThemeToken';
import Heading from '../../components/Heading';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { CategoryModal, CompanyModal, SkillModal } from './SubscriptionModals';
import JobAlertModal from './JobAlertModal';
import { Loading } from '../../components/Loading';
import message from '../../components/Message';

import styles from './Subscriptions.module.css';
import { useFormattedDate } from '../../hooks/useFormattedDate';
import { useThemeMode } from '../../context/ThemeContext';

const SUBSCRIPTION_TYPES = {
    COMPANY: 1,
    CATEGORY: 2,
    SKILL: 3,
} as const;

interface CategoryItem {
    id: number;
    title: string;
}

interface SubscriptionData {
    id: string;
    frequency: number;
    frequencyTitle: string;
    message: string;
    category: CategoryItem[];
    company: CategoryItem[];
    skills: CategoryItem[];
    created_at?: string;
    parent: number;
}

interface ApiResponse {
    data: SubscriptionData[];
}

const Subscriptions: React.FC = () => {
    const { t } = useTranslation();
    const { getFollows, removeFollows, updateFollows, createFollows, removeBulkFollows } =
        useClientApi();
    const token = useThemeToken();
    const { Text } = Typography;
    const { showModal, hideModal } = useModal();
    const screens = Grid.useBreakpoint();
    const [loading, setLoading] = useState(false);
    const isSmallScreen = !screens.md;
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [data, setData] = useState<SubscriptionData[]>();
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const formatDate = useFormattedDate();
    const { isDark } = useThemeMode();
    const { i18n } = useTranslation();
    const fetchFollows = async () => {
        setLoading(true);
        try {
            const response = (await getFollows()) as ApiResponse;
            setData(response.data);
        } catch (error) {
            message.error(t('error'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFollows();
    }, []);

    const handleDeleteRow = async (id: string) => {
        try {
            await removeFollows(Number(id));
            await fetchFollows();
            message.success(t('success'));
        } catch (error) {
            message.error(t('error'));
        }
    };

    const handleBulkDelete = async () => {
        if (selectedRowKeys.length === 0) return;
        try {
            const ids = selectedRowKeys.map((key) => Number(key));
            await removeBulkFollows(ids);
            setData((prev) => prev?.filter((item) => !selectedRowKeys.includes(item.id)) || []);
            setSelectedRowKeys([]);
            message.success(t('success'));
        } catch (error) {
            message.error(t('error'));
        }
    };

    const handleSubmit = async (values: any) => {
        if (values.id) {
            try {
                await updateFollows({
                    id: values.id,
                    frequency: values.frequency,
                    parent: values.type,
                    ...(values.category && {
                        categories: Array.isArray(values.category)
                            ? values.category
                            : [values.category],
                    }),
                    ...(values.companies && {
                        companies: Array.isArray(values.companies)
                            ? values.companies
                            : [values.companies],
                    }),
                    ...(values.skills && {
                        skills: Array.isArray(values.skills) ? values.skills : [values.skills],
                    }),
                });
                message.success(t('success'));
                await fetchFollows();
                hideModal();
            } catch (error: any) {
                try {
                    const errorString = error.toString().replace('Error: ', '');
                    const parsedError = JSON.parse(errorString);
                    message.error(parsedError[0]?.message);
                } catch (parseError) {}
            }
        } else {
            try {
                await createFollows({
                    frequency: values.frequency,
                    parent: values.type,
                    ...(values.category && {
                        categories: Array.isArray(values.category)
                            ? values.category
                            : [values.category],
                    }),
                    ...(values.companies && {
                        companies: Array.isArray(values.companies)
                            ? values.companies
                            : [values.companies],
                    }),
                    ...(values.skills && {
                        skills: Array.isArray(values.skills) ? values.skills : [values.skills],
                    }),
                });
                message.success(t('success'));
                await fetchFollows();
                hideModal();
            } catch (error: any) {
                try {
                    const errorString = error.toString().replace('Error: ', '');
                    const parsedError = JSON.parse(errorString);
                    message.error(parsedError[0]?.message);
                } catch (parseError) {}
            }
        }
    };

    const handleEdit = (record: SubscriptionData) => {
        if (record.parent === 2) {
            showModal(
                <CategoryModal
                    onCancel={hideModal}
                    onSubmit={(values) =>
                        handleSubmit({
                            ...values,
                            id: record.id,
                            type: SUBSCRIPTION_TYPES.CATEGORY,
                        })
                    }
                    initialValues={{
                        id: record.id,
                        categories: record.category || [],
                        companies: record.company || [],
                        skills: record.skill || [],
                        frequency: record.frequency,
                    }}
                />,
            );
        } else if (record.parent === 1) {
            showModal(
                <CompanyModal
                    onCancel={hideModal}
                    onSubmit={(values) =>
                        handleSubmit({ ...values, id: record.id, type: SUBSCRIPTION_TYPES.COMPANY })
                    }
                    initialValues={{
                        id: record.id,
                        companies: record.company || [],
                        categories: record.category || [],
                        skills: record.skill || [],
                        frequency: record.frequency,
                    }}
                />,
            );
        } else if (record.parent === 3) {
            showModal(
                <SkillModal
                    onCancel={hideModal}
                    onSubmit={(values) =>
                        handleSubmit({ ...values, id: record.id, type: SUBSCRIPTION_TYPES.SKILL })
                    }
                    initialValues={{
                        id: record.id,
                        skills: record.skill || [],
                        categories: record.category || [],
                        companies: record.company || [],
                        frequency: record.frequency,
                    }}
                />,
            );
        }
    };

    const columns: ColumnsType<SubscriptionData> = [
        {
            title: t('categories'),
            dataIndex: 'categories',
            key: 'categories',
            render: (_, record) => (
                <div className={styles.companyCell}>
                    {record.category?.map((cat) => cat.title).join(', ') || t('allCategories')}
                </div>
            ),
        },
        {
            title: t('companies'),
            dataIndex: 'companies',
            key: 'companies',
            render: (_, record) => (
                <div className={styles.companyCell}>
                    {record.company?.map((comp) => comp.title).join(', ') || t('allCompanies')}
                </div>
            ),
        },
        {
            title: t('skills'),
            dataIndex: 'skills',
            key: 'skills',
            render: (_, record) => (
                <Text>
                    {record.skill?.map((skill) => skill.title).join(', ') || t('allSkills')}
                </Text>
            ),
        },
        {
            title: t('createdAt'),
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (_, record) => <Text>{formatDate(record.created_at)}</Text>,
        },
        {
            title: t('frequency'),
            dataIndex: 'frequency',
            key: 'frequency',
            render: (_, record) => <Text>{record.frequencyTitle}</Text>,
        },
        {
            title: '',
            key: 'actions',
            align: 'center' as const,
            render: (_, record) => (
                <Space>
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                    />
                    <Popconfirm
                        title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                        onConfirm={() => handleDeleteRow(record.id)}
                        okText={t('yes')}
                        cancelText={t('no')}
                    >
                        <Button type="text" icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    const showJobAlertModal = () => {
        showModal(<JobAlertModal onCancel={hideModal} onSuccess={fetchFollows} />);
    };

    const showCategoryModal = () => {
        showModal(
            <CategoryModal
                onCancel={hideModal}
                onSubmit={(values) =>
                    handleSubmit({ ...values, type: SUBSCRIPTION_TYPES.CATEGORY })
                }
            />,
        );
    };

    const showCompanyModal = () => {
        showModal(
            <CompanyModal
                onCancel={hideModal}
                onSubmit={(values) => handleSubmit({ ...values, type: SUBSCRIPTION_TYPES.COMPANY })}
            />,
        );
    };

    const showSkillModal = () => {
        showModal(
            <SkillModal
                onCancel={hideModal}
                onSubmit={(values) => handleSubmit({ ...values, type: SUBSCRIPTION_TYPES.SKILL })}
            />,
        );
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('subscriptions')}</Heading>

            {loading ? (
                <Loading />
            ) : data && data.length > 0 ? (
                <div>
                    <div className={styles.clearWrapper}>
                        <Popconfirm
                            title={
                                <span
                                    dangerouslySetInnerHTML={{ __html: t('confirmDeleteBulk') }}
                                />
                            }
                            onConfirm={handleBulkDelete}
                            okText={t('yes')}
                            cancelText={t('no')}
                            disabled={selectedRowKeys.length === 0}
                        >
                            <Button disabled={selectedRowKeys.length === 0}>
                                <img src={Images.trashIcon} alt="Trash" />
                                {t('clear')}
                            </Button>
                        </Popconfirm>
                        <Button type="primary" onClick={showJobAlertModal}>
                            + {t('addNewJobAlert')}
                        </Button>
                    </div>

                    <Table
                        className="mb-20"
                        rowKey="id"
                        rowSelection={rowSelection}
                        columns={columns}
                        dataSource={data}
                        loading={loading}
                        pagination={false}
                        scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                    />
                </div>
            ) : (
                <>
                    <Text className={styles.subsciptionHeading}>{t('subsciptionHeading')}</Text>
                    <Row justify="center" gutter={[16, 16]} className={styles.subscriptionBlock}>
                        <Col className={styles.subCol} xs={8} sm={12} md={6}>
                            <Button
                                style={{ background: token.colorBgBase }}
                                className={`${styles.subscriptionItemMain} mb-12`}
                                onClick={showCategoryModal}
                            >
                                <img
                                    src={isDark() ? Images.subCategoriesDark : Images.subCategories}
                                    alt="Categories"
                                    className={styles.subCatImg}
                                />
                                <Text className={styles.itemDesc}>{t('categories')}</Text>
                            </Button>
                        </Col>
                        <Col className={styles.subCol} xs={8} sm={12} md={6}>
                            <Button
                                style={{ background: token.colorBgBase }}
                                className={`${styles.subscriptionItemMain} mb-12`}
                                onClick={showCompanyModal}
                            >
                                <img
                                    src={isDark() ? Images.subCompaniesDark : Images.subCompanies}
                                    alt="Companies"
                                    className={styles.subCatImg}
                                />
                                <Text className={styles.itemDesc}>{t('companies')}</Text>
                            </Button>
                        </Col>
                        <Col className={styles.subCol} xs={8} sm={12} md={6}>
                            <Button
                                className={`${styles.subscriptionItemMain} mb-12`}
                                onClick={showSkillModal}
                            >
                                <img
                                    src={isDark() ? Images.subSkillsDark : Images.subSkills}
                                    alt="Skills"
                                    className={styles.subCatImg}
                                />
                                <Text className={styles.itemDesc}>{t('skills')}</Text>
                            </Button>
                        </Col>
                    </Row>
                </>
            )}
        </div>
    );
};

export default Subscriptions;
