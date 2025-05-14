import React, {useEffect, useState} from 'react';
import {Button, message, Popconfirm, Spin, Table} from 'antd';
import type {ColumnsType} from 'antd/es/table';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';
import {Images} from '../../assets/images';
import NoData from '../../components/noData/NoData';
import {useClientApi} from '../../api/clientApi';
import {DeleteOutlined} from "@ant-design/icons";

import styles from './History.module.css';

interface HistoryRecord {
    key: string;
    company: string;
    jobTitle: string;
    status: string;
    date: string;
    deadline: string;
}

const History: React.FC = () => {
    const {getApplicant, removeApplicant} = useClientApi();
    const {t} = useTranslation();
    const [data, setData] = useState<HistoryRecord[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await getApplicant();
                const fetchedData: HistoryRecord[] = response.map((item: any) => ({
                    key: item.id.toString(),
                    company: item.company_title,
                    jobTitle: item.job_announcement_title,
                    status: item.status_title,
                    date: item.date,
                    deadline: item.deadline,
                }));
                setData(fetchedData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching applicants:', error);
            }
        };

        fetchData();
    }, []);

    const handleDeleteRow = async (key: string) => {
        try {
            setData(prev => prev.filter(item => item.key !== key));
            await removeApplicant(Number(key));
            message.success(t('deletedSuccessfully'));
        } catch (error) {
            console.error('Failed to delete:', error);
            message.error(t('deleteFailed'));
        }
    };


    const handleBulkDelete = () => {
        if (selectedRowKeys.length === 0) return;
        setData((prev) => prev.filter((item) => !selectedRowKeys.includes(item.key)));
        setSelectedRowKeys([]);
        message.success(t('deletedSuccessfully'));
    };

    const columns: ColumnsType<HistoryRecord> = [
        {
            title: t('company'),
            dataIndex: 'company',
            key: 'company',
        },
        {
            title: t('jobTitle'),
            dataIndex: 'jobTitle',
            key: 'jobTitle',
        },
        {
            title: t('status'),
            dataIndex: 'status',
            key: 'status',
        },
        {
            title: t('date'),
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: t('deadline'),
            dataIndex: 'deadline',
            key: 'deadline',
        },
        {
            title: '',
            key: 'delete',
            align: 'center',
            render: (_, record) => (
                <Popconfirm
                    title={<span dangerouslySetInnerHTML={{__html: t('confirmDelete')}}/>}
                    onConfirm={() => handleDeleteRow(record.key)}
                    okText={t('ok')}
                    cancelText={t('cancel')}
                >
                    <DeleteOutlined className={styles.deleteBtn}/>
                </Popconfirm>
            )
        }
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => {
            setSelectedRowKeys(newSelectedRowKeys);
        },
    };

    const components = {
        header: {
            row: (props: any) => (
                <tr {...props} className={styles.tableTitle}/>
            ),
        },
    };

    return (
        <div>
            <h2 className={styles.title}>{t('applicationHistory')}</h2>

            {loading ? (
                <div className={styles.loadingContainer}>
                    <Spin size="large" tip={'Loading'}/>
                </div>
            ) : data.length === 0 ? (
                <NoData
                    icon={Images.historyOutlined}
                    message={t('noDataHistory')}
                    buttonText={t('goToJobs')}
                    onButtonClick={() => navigate('/jobs')}
                    showButton
                />
            ) : (
                <>
                    <div className={styles.clearWrapper}>
                        <Popconfirm
                            title={<span dangerouslySetInnerHTML={{__html: t('confirmDelete')}} />}
                            onConfirm={handleBulkDelete}
                            okText={t('ok')}
                            cancelText={t('cancel')}
                            disabled={selectedRowKeys.length === 0}
                        >
                            <Button disabled={selectedRowKeys.length === 0} className={styles.clearButton} >
                                <img src={Images.trashIcon} alt="Trash"/>
                                {t('clear')}
                            </Button>
                        </Popconfirm>
                    </div>

                    <Table
                        rowSelection={rowSelection}
                        columns={columns}
                        dataSource={data}
                        components={components}
                        pagination={{
                            pageSize: 20,
                            showSizeChanger: true,
                            pageSizeOptions: ['50', '100'],
                        }}
                    />
                </>
            )}
        </div>
    );
};

export default History;
