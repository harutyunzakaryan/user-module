import React, { useState } from 'react';
import {Grid, Popconfirm, Table} from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import {Images} from "../../assets/images";
import NoData from "../../components/noData/NoData";
import {DeleteOutlined} from "@ant-design/icons";
import {useThemeToken} from "../../hooks/useThemeToken";
import Heading from "../../components/Heading";
const { useBreakpoint } = Grid;
import {useFormattedDate} from "../../hooks/useFormattedDate";
import styles from './Job.module.css';

interface JobRecord {
    key: string;
    company: string;
    jobTitle: string;
    date: string;
}

const JobInvitations: React.FC = () => {
    const { t } = useTranslation();
    const token = useThemeToken();
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    const columns: ColumnsType<JobRecord> = [
        {
            title: t('Company'),
            dataIndex: 'company',
            key: 'company',
            render: (text: string, record: JobRecord) => (
                <div className={styles.companyCell}>
                    <img src={Images.udemy} alt="company" className={styles.companyIcon} />
                    <div>
                        <div className={styles.jobTitle}>{record.jobTitle}</div>
                        <div className={styles.company}>{text}</div>
                    </div>
                </div>
            ),
        },
        {
            title: t('Date'),
            dataIndex: 'date',
            key: 'date',
            render: (date: string) => (
                <div className={styles.companyCell}>
                    <img src={Images.calendarOutlined} alt="calendar"  />
                    <div>{formatDate(date)}</div>
                </div>
            ),
        },
        {
            title: '',
            dataIndex: 'action',
            key: 'action',
        },
        {
            title: '',
            key: 'delete',
            align: 'center',
            render: (_, record) => (
                <Popconfirm
                    title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                    okText={t('ok')}
                    cancelText={t('cancel')}
                >
                    <DeleteOutlined className={styles.deleteBtn} />
                </Popconfirm>
            ),
        }
    ];

    const data: JobRecord[] = [];
    // const data: JobRecord[] = [
    //     {
    //         key: '1',
    //         company: 'Udemy',
    //         jobTitle: 'Graphic Designer',
    //         date: '2025-05-12'
    //     },
    //     {
    //         key: '2',
    //         company: 'Udemy',
    //         jobTitle: 'Senior Specialist',
    //         date: '2025-05-12'
    //     },
    //     {
    //         key: '3',
    //         company: 'Udemy',
    //         jobTitle: 'Graphic Designer',
    //         date: '2025-05-12'
    //     }
    // ];


    return (
        <div style={{background: token.colorBgBase}}>
            <Heading>{t('jobInvitations')}</Heading>

            {data.length === 0 ? (
                <NoData
                    icon={Images.historyOutlined}
                    message={t('noDataInvitations')}
                />
            ) : (
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    showHeader={false}
                    scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                />
            )}
        </div>
    );
};

export default JobInvitations;
