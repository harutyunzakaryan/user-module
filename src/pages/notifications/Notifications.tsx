import React, { useEffect, useState } from 'react';
import {
    Table,
    Button,
    Popconfirm,
    message,
    Typography,
    Grid,
    Spin,
} from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { DeleteOutlined } from '@ant-design/icons';
import NoData from '../../components/noData/NoData';
import { Images } from '../../assets/images';
import { useThemeToken } from '../../hooks/useThemeToken';
import Heading from '../../components/Heading';
import { useFormattedDate } from '../../hooks/useFormattedDate';
import styles from './Notifications.module.css';
import { useClientApi } from '../../api/clientApi';

interface NotificationRecord {
    key: string;
    logo: string;
    company: string;
    jobTitle: string;
    received: string;
    description: string;
    id: string; // assuming `id` comes from backend
}

const Notifications: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const { Text } = Typography;
    const screens = Grid.useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();

    const { getNotifications, removeNotifications } = useClientApi();
    const [data, setData] = useState<NotificationRecord[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchNotifications = async () => {
            setLoading(true);
            try {
                const response = await getNotifications();
                const formatted = response.map((item: any) => ({
                    id: item.id,
                    logo: item.logo,
                    message: item.message,
                    company: '',
                    jobTitle: '',
                    received: formatDate(item.created_at),
                }));
                setData(formatted);
            } catch (error) {
                message.error(t('failedToLoad'));
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, []);

    const handleDeleteRow = async (id: string) => {
        try {
            await removeNotifications([id]);
            setData((prev) => prev.filter((item) => item.id !== id));
            message.success(t('deletedSuccessfully'));
        } catch (error) {
            message.error(t('deleteFailed'));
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
            dataIndex: 'description',
            key: 'description',
            render: (message) => <Text>{message}</Text>,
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

    const handleClearAll = async () => {
        try {
            const idsToDelete = data.map((item) => item.id);
            await removeNotifications(idsToDelete);
            setData([]);
            message.success(t('deletedSuccessfully'));
        } catch (error) {
            message.error(t('deleteFailed'));
        }
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('notifications')}</Heading>

            {loading ? (
                <div className={styles.loadingContainer}>
                    <Spin size="large" tip={'Loading'} />
                </div>
            ) : data.length === 0 ? (
                <NoData icon={Images.notificationOutlined} message={t('noDataNotifications')} />
            ) : (
                <>
                    <div className={styles.clearWrapper}>
                        <Button className="mb-16" onClick={handleClearAll}>
                            <img src={Images.trashIcon} alt="Trash" />
                            {t('clear')}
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
                </>
            )}
        </div>
    );
};

export default Notifications;
