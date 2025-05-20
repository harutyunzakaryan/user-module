import React, { useState } from 'react';
import {Table, Button, Popconfirm, message, Typography, Grid} from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { DeleteOutlined } from '@ant-design/icons';
import NoData from "../../components/noData/NoData";
import { Images } from '../../assets/images';
import {useThemeToken} from "../../hooks/useThemeToken";
import Heading from "../../components/Heading";
const { useBreakpoint } = Grid;
import {useFormattedDate} from "../../hooks/useFormattedDate";
import styles from './Notifications.module.css';

interface NotificationRecord {
    key: string;
    company: string;
    jobTitle: string;
    received: string;
    description: string;
}

const Notifications: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const {Text} = Typography;
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    const [data, setData] = useState<NotificationRecord[]>([
        {
            key: '1',
            company: 'Yeremyan Project',
            jobTitle: 'Graphic Designer',
            description:'Description',
            received: '2025-05-12',
        },
        {
            key: '2',
            company: 'Yeremyan Project',
            jobTitle: 'Graphic Designer',
            description:'Description',
            received: '2025-05-12',
        },
        {
            key: '3',
            company: 'Yeremyan Project',
            jobTitle: 'Graphic Designer',
            description:'Description',
            received: '2025-05-12',
        },
    ]);

    const handleDeleteRow = (key: string) => {
        setData((prev) => prev.filter((item) => item.key !== key));
        message.success(t('deletedSuccessfully'));
    };

    const columns: ColumnsType<NotificationRecord> = [
        {
            title: t('Company'),
            dataIndex: 'company',
            key: 'company',
            render: (text: string, record) => (
                <div className={styles.companyCell}>
                    <img src={Images.udemy} alt="company" className={styles.companyIcon} />
                    <div>
                        <Text className={styles.jobTitle}>{record.jobTitle}</Text>
                        <Text className={styles.company}>{record.company}</Text>
                    </div>
                </div>
            ),
        },
        {
            title: t('Description'),
            dataIndex: 'description',
            key: 'description',
            render: (description:string) => (
                <Text>{description}</Text>
            ),
        },
        {
            title: t('Received'),
            dataIndex: 'received',
            key: 'received',
            render: (received:string) => (
                <Text>{received}</Text>
            ),
        },
        {
            title: '',
            key: 'delete',
            align: 'center',
            render: (_, record) => (
                <Popconfirm
                    title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                    onConfirm={() => handleDeleteRow(record.key)}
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

    const components = {
        header: {
            row: (props: any) => <tr {...props}  />,
        },
    };

    return (
        <div style={{background: token.colorBgBase}}>
            <Heading>{t('notifications')}</Heading>
            {data.length === 0 ? (
                <NoData
                    icon={Images.notificationOutlined}
                    message={t('noDataNotifications')}
                />
            ) : (
                <>
                    <div className={styles.clearWrapper}>
                        <Button className="mb-16" onClick={() => setData([])}>
                            <img src={Images.trashIcon} alt="Trash" />
                            {t('clear')}
                        </Button>
                    </div>

                    <Table
                        rowSelection={rowSelection}
                        columns={columns}
                        dataSource={data}
                        pagination={false}
                        components={components}
                        scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                    />
                </>
            )}
        </div>
    );
};

export default Notifications;
