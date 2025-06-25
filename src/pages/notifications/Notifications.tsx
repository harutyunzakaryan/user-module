import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, Typography, Grid } from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { DeleteOutlined } from '@ant-design/icons';
import NoData from '../../components/EmptyData';
import { Images } from '../../assets/images';
import { useThemeToken } from '../../hooks/useThemeToken';
import Heading from '../../components/Heading';
import { useFormattedDate } from '../../hooks/useFormattedDate';
import styles from './Notifications.module.css';
import { useClientApi } from '../../api/clientApi';
import { Loading } from '../../components/Loading';
import message from '../../components/Message';
import { useScrollToTop } from '../../hooks/useScrollToTop';
interface ApiResponse {
    id: string;
    logo: string;
    message: string;
    created_at: string;
}

interface NotificationRecord {
    logo: string;
    company: string;
    jobTitle: string;
    received: string;
    message: string;
    id: string;
}

interface MessageData {
    messageKey: string;
    varsKey: string[];
    companyName: {
        [key: string]: string | null;
    };
    position: {
        [key: string]: string;
    };
}

const Notifications: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const { Text } = Typography;
    const screens = Grid.useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const scrollToTop = useScrollToTop();
    const { getNotifications, removeNotifications, removeBulkNotifications } = useClientApi();
    const [data, setData] = useState<NotificationRecord[]>([]);
    const [loading, setLoading] = useState(false);

    const parseMessage = (messageStr: string) => {
        try {
            const messageData = JSON.parse(messageStr) as MessageData;
            const companyName = messageData.companyName?.[1] || '';
            const position = messageData.position?.[1] || '';

            switch (messageData.messageKey) {
                case '2':
                    return `${companyName} action 2: ${position}`;
                case '4':
                    return `${companyName} action 4 : ${position}`;
                case '6':
                    return `${companyName} posted a new job: ${position}`;
                default:
                    return messageStr;
            }
        } catch (e) {
            return messageStr;
        }
    };

    useEffect(() => {
        const fetchNotifications = async () => {
            setLoading(true);
            try {
                const response = (await getNotifications()) as ApiResponse[];
                const formatted = response.map((item) => ({
                    id: item.id,
                    logo: item.logo,
                    message: item.message,
                    company: '',
                    jobTitle: '',
                    received: formatDate(item.created_at) || '',
                }));
                setData(formatted);
            } catch (error) {
                message.error(t('error'));
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, []);

    const handleDeleteRow = async (id: string) => {
        try {
            await removeNotifications(Number(id));
            setData((prev) => prev.filter((item) => item.id !== id));
            message.success(t('success'));
        } catch (error) {
            message.error(t('error'));
        }
    };

    const columns: ColumnsType<NotificationRecord> = [
        {
            title: t('company'),
            dataIndex: 'company',
            key: 'company',
            render: (_, record) => (
                <div className={styles.companyCell}>
                    <img src={record.logo} alt="company" className={styles.companyIcon} />
                    <div>
                        <Text className={styles.jobTitle}>{record.jobTitle}</Text>
                        <Text className={styles.company}>{record.company}</Text>
                    </div>
                </div>
            ),
        },
        {
            title: t('description'),
            dataIndex: 'message',
            key: 'message',
            render: (message) => <Text>{parseMessage(message)}</Text>,
        },
        {
            title: t('received'),
            dataIndex: 'received',
            key: 'received',
            render: (received) => <Text>{received}</Text>,
        },
        {
            title: '',
            key: 'delete',
            align: 'center',
            render: (_, record) => (
                <Popconfirm
                    title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                    onConfirm={() => handleDeleteRow(record.id)}
                    okText={t('ok')}
                    cancelText={t('cancel')}
                >
                    <DeleteOutlined className="cursor-pointer fs-16" />
                </Popconfirm>
            ),
        },
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    const handleBulkDelete = async () => {
        if (selectedRowKeys.length === 0) return;
        try {
            await removeBulkNotifications(selectedRowKeys.map(Number));
            setData((prev) => prev.filter((item) => !selectedRowKeys.includes(item.id)));
            setSelectedRowKeys([]);
            message.success(t('success'));
        } catch (error) {
            message.error(t('error'));
        }
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('notifications')}</Heading>

            {loading ? (
                <Loading />
            ) : data.length === 0 ? (
                <NoData icon={Images.notificationOutlined} message={t('noDataNotifications')} />
            ) : (
                <>
                    <div className={styles.clearWrapper}>
                        <Popconfirm
                            title={
                                <span
                                    dangerouslySetInnerHTML={{ __html: t('confirmDeleteBulk') }}
                                />
                            }
                            onConfirm={handleBulkDelete}
                            okText={t('ok')}
                            cancelText={t('cancel')}
                            disabled={selectedRowKeys.length === 0}
                        >
                            <Button disabled={selectedRowKeys.length === 0} className="mb-16">
                                <img src={Images.trashIcon} alt="Trash" />
                                {t('clear')}
                            </Button>
                        </Popconfirm>
                    </div>

                    <Table
                        rowKey="id"
                        rowSelection={rowSelection}
                        columns={columns}
                        dataSource={data}
                        loading={loading}
                        pagination={{
                            current: currentPage,
                            pageSize: pageSize,
                            locale: { items_per_page: t('tablePageSelect') },
                            onChange: (page, size) => {
                                setCurrentPage(page);
                                setPageSize(size || 10);
                                scrollToTop();
                            },
                            showSizeChanger: false,
                            pageSizeOptions: ['10', '20', '50'],
                            style: isSmallScreen
                                ? {
                                      display: 'flex',
                                      justifyContent: 'center',
                                      marginTop: '16px',
                                  }
                                : undefined,
                        }}
                        scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                    />
                </>
            )}
        </div>
    );
};

export default Notifications;
