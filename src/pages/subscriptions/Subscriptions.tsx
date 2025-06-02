import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Row,
    Col,
    Typography,
    Table,
    Grid,
    Popconfirm,
    message,
    Button,
    Spin,
} from '@hkarapetyan/react-component';
import { Images } from '../../assets/images';
import { useModal } from '../../context/ModalContext';
import { useClientApi } from '../../api/clientApi';
import { useThemeToken } from '../../hooks/useThemeToken';
import Heading from '../../components/Heading';
import styles from './Subscriptions.module.css';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined } from '@ant-design/icons';
import { useFormattedDate } from '../../hooks/useFormattedDate';
import { CategoryModal, CompanyModal, SkillModal } from './SubscriptionModals';
import JobAlertModal from './JobAlertModal';

interface SubscriptionData {
    id: string;
    frequency: string;
    message: string;
    company: string;
    jobTitle: string;
    received: string;
    categories?: string[];
    companies?: string[];
    skills?: string[];
    createdAt?: string;
}

interface ApiResponse {
    data: {
        id: string;
        frequencyTitle: string;
        message: string;
        created_at: string;
    }[];
}

const Subscriptions: React.FC = () => {
    const { t } = useTranslation();
    const { getFollows } = useClientApi();
    const token = useThemeToken();
    const { Text } = Typography;
    const { showModal, hideModal } = useModal();
    const screens = Grid.useBreakpoint();
    const [loading, setLoading] = useState(false);
    const isSmallScreen = !screens.md;
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [data, setData] = useState<SubscriptionData[]>();
    const formatDate = useFormattedDate();

    useEffect(() => {
        const fetchFollows = async () => {
            setLoading(true);
            try {
                const response = await getFollows() as ApiResponse;
                const formatted = response.data.map((item) => ({
                    id: item.id,
                    frequency: item.frequencyTitle,
                    message: item.message,
                    company: '',
                    jobTitle: '',
                    received: formatDate(item.created_at) || '',
                }));
                setData(formatted);
            } catch (error) {
                message.error(t('failedToLoad'));
            } finally {
                setLoading(false);
            }
        };

        fetchFollows();
    }, []);

    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    const columns: ColumnsType<SubscriptionData> = [
        {
            title: t('categories'),
            dataIndex: 'categories',
            key: 'categories',
            render: (_, record) => <div className={styles.companyCell}>{record.categories?.join(', ') || ''}</div>,
        },
        {
            title: t('companies'),
            dataIndex: 'companies',
            key: 'companies',
            render: (_, record) => <div className={styles.companyCell}>{record.companies?.join(', ') || ''}</div>,
        },
        {
            title: t('skills'),
            dataIndex: 'skills',
            key: 'skills',
            render: (_, record) => <Text>{record.skills?.join(', ') || ''}</Text>,
        },
        {
            title: t('createdAt'),
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (_, record) => <Text>{record.received}</Text>,
        },
        {
            title: t('frequency'),
            dataIndex: 'frequency',
            key: 'frequency',
            render: (_, record) => <Text>{record.frequency}</Text>,
        },
        {
            title: '',
            key: 'delete',
            align: 'center' as const,
            render: (_, record) => (
                <Popconfirm
                    title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                    // onConfirm={() => handleDeleteRow(record.id)}
                    okText={t('ok')}
                    cancelText={t('cancel')}
                >
                    <DeleteOutlined className="cursor-pointer fs-16" />
                </Popconfirm>
            ),
        },
    ];

    const handleSubmit = (values: any) => {
        console.log('Form values:', values);
        // TODO: Implement API call to save subscription
        hideModal();
    };

    const showJobAlertModal = () => {
        showModal(<JobAlertModal onCancel={hideModal} />);
    };

    const showCategoryModal = () => {
        showModal(<CategoryModal onCancel={hideModal} onSubmit={handleSubmit} />);
    };

    const showCompanyModal = () => {
        showModal(<CompanyModal onCancel={hideModal} onSubmit={handleSubmit} />);
    };

    const showSkillModal = () => {
        showModal(<SkillModal onCancel={hideModal} onSubmit={handleSubmit} />);
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('subscriptions')}</Heading>

            {loading ? (
                <div className={styles.loadingContainer}>
                    <Spin size="large" tip={'Loading'} />
                </div>
            ) : data && data.length > 0 ? (
                <div style={{ marginTop: '40px' }}>
                    <div className={styles.clearWrapper}>
                        <Button>
                            <img src={Images.trashIcon} alt="Trash" />
                            {t('clear')}
                        </Button>
                        <Button type="primary" onClick={showJobAlertModal}>
                            + {t('addNewJobAlert')}
                        </Button>
                    </div>

                    <Table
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
                    <Col xs={24} sm={12} md={6}>
                        <button
                            style={{ background: token.colorBgBase }}
                            className={styles.subscriptionItem}
                            onClick={showCategoryModal}
                        >
                            <img src={Images.subCategories} alt="Categories" />
                            <Text className={styles.itemDesc}>{t('categories')}</Text>
                        </button>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <button
                            style={{ background: token.colorBgBase }}
                            className={styles.subscriptionItem}
                            onClick={showCompanyModal}
                        >
                            <img src={Images.subCompanies} alt="Companies" />
                            <Text className={styles.itemDesc}>{t('companies')}</Text>
                        </button>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <button 
                            className={styles.subscriptionItem}
                            onClick={showSkillModal}
                        >
                            <img src={Images.subSkills} alt="Skills" />
                            <Text className={styles.itemDesc}>{t('skills')}</Text>
                        </button>
                    </Col>
                </Row>
                </>
            )}
        </div>
    );
};

export default Subscriptions;
