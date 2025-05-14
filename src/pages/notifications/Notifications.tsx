import React, { useState } from 'react';
import { Table, Button, Popconfirm, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { DeleteOutlined } from '@ant-design/icons';
import NoData from "../../components/noData/NoData";
import { Images } from '../../assets/images';

import styles from './Notifications.module.css';

interface NotificationRecord {
    key: string;
    company: string;
    description: string;
    received: string;
}

const Notifications: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [data, setData] = useState<NotificationRecord[]>([
        {
            key: '1',
            company: 'Yeremyan Project',
            description: 'Graphic Designer',
            received: '2025-05-12',
        },
        {
            key: '2',
            company: 'Yeremyan Project',
            description: 'Graphic Designer',
            received: '2025-05-12',
        },
        {
            key: '3',
            company: 'Yeremyan Project',
            description: 'Graphic Designer',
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
        },
        {
            title: t('Description'),
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: t('Received'),
            dataIndex: 'received',
            key: 'received',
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
                    <DeleteOutlined className={styles.deleteBtn} />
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
            row: (props: any) => <tr {...props} className={styles.tableTitle} />,
        },
    };

    return (
        <div>
            <h2 className={styles.title}>{t('notifications')}</h2>

            {data.length === 0 ? (
                <NoData
                    icon={Images.notificationOutlined}
                    message={t('noDataNotifications')}
                />
            ) : (
                <>
                    <div className={styles.clearWrapper}>
                        <Button className={styles.clearButton} onClick={() => setData([])}>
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
                    />
                </>
            )}
        </div>
    );
};

export default Notifications;
