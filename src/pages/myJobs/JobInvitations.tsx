import React, { useState } from 'react';
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import {Images} from "../../assets/images";
import NoData from "../../components/noData/NoData";
import styles from './Job.module.css';

interface JobRecord {
    key: string;
    company: string;
    jobTitle: string;
    date: string;
}

const JobInvitations: React.FC = () => {
    const { t } = useTranslation();
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const columns: ColumnsType<JobRecord> = [
        {
            title: t('Company'),
            dataIndex: 'company',
            key: 'company',
        },
        {
            title: t('Date'),
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: '',
            dataIndex: 'action',
            key: 'action',
        }
    ];

    // const data: HistoryRecord[] = [];
    const data: JobRecord[] = [
        {
            key: '1',
            company: 'Senior accountant',
            jobTitle: 'Graphic Designer',
            date: '2025-05-12'
        },
        {
            key: '2',
            company: 'Senior accountant',
            jobTitle: 'Senior Specialist',
            date: '2025-05-12'
        },
        {
            key: '3',
            company: 'Senior accountant',
            jobTitle: 'Graphic Designer',
            date: '2025-05-12'
        }
    ];


    return (
        <div>
            <h2 className={styles.title}>{t('jobInvitations')}</h2>

            {data.length === 0 ? (
                <NoData
                    icon={Images.historyOutlined}
                    message={t('noDataHistory')}
                />
            ) : (
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    showHeader={false}
                />
            )}
        </div>
    );
};

export default JobInvitations;
