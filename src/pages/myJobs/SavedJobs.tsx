import React, { useEffect, useState } from 'react';
import { Button, Grid, Popconfirm, Table, Typography } from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import NoData from '../../components/EmptyData';
import { useClientApi } from '../../api/clientApi';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import Heading from '../../components/Heading';
const { useBreakpoint } = Grid;
import message from '../../components/Message';
import { useFormattedDate } from '../../hooks/useFormattedDate';
import { JobItem, JobResponseItem } from '../../types/api';
import { DeleteOutlined } from '@ant-design/icons';

import styles from './Job.module.css';
import { Loading } from '../../components/Loading';
import { useScrollToTop } from '../../hooks/useScrollToTop';

const SavedJobs: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<JobItem[]>([]);
    const { getSavedJob, removeSavedJob } = useClientApi();
    const { getExternalUrl } = useLocalizedUrl();
    const token = useThemeToken();
    const { Text } = Typography;
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    useScrollToTop();
    const handleDeleteRow = async (id: string) => {
        try {
            setData((prev) => prev.filter((item) => item.savedJobId !== id));
            await removeSavedJob(Number(id));
            message.success(t('success'));
        } catch (error) {
            console.error('Failed to delete:', error);
            message.error(t('error'));
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = (await getSavedJob()) as any[];
                const fetchedData: JobItem[] = response.map((item: any) => ({
                    id: item.id.toString(),
                    company: item.companiesStruct?.title?.[i18n.language] || '',
                    jobTitle: item.title?.[i18n.language] || '',
                    slug: item.slug?.[i18n.language] || '',
                    deadline: item.deadline,
                    feature_image: item.companiesStruct?.profile_image || '',
                    savedJobId: item.saved_job_id?.toString() || item.id.toString(),
                    job_status: item.status === 1,
                    created_at: item.created_at || item.deadline || new Date().toISOString(),
                    job_slug: item.slug?.[i18n.language] || '',
                }));
                setData(fetchedData);
                setLoading(false);
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const columns: ColumnsType<JobItem> = [
        {
            title: t('Company'),
            dataIndex: 'company',
            key: 'company',
            render: (text: string, record: JobItem) => (
                <div className={styles.companyCell}>
                    <img src={record.feature_image} alt="company" className={styles.companyIcon} />
                    <div>
                        <Text className={styles.jobTitle}>{record.jobTitle}</Text>
                        <Text className={styles.company}>{text}</Text>
                    </div>
                </div>
            ),
        },
        {
            title: t('Deadline'),
            dataIndex: 'deadline',
            key: 'deadline',
            render: (_, record: JobItem) => (
                <div className={styles.companyCell}>
                    <>
                        {!record.job_status ? (
                            <Text type="danger">{t('expired')}</Text>
                        ) : (
                            <div className="d-flex gap-4">
                                <img
                                    src={Images.calendarOutlined}
                                    alt="calendar"
                                    className="mr-2"
                                />
                                <Text>
                                    {record.deadline
                                        ? formatDate(record.deadline)
                                        : formatDate(record?.created_at)}
                                </Text>
                            </div>
                        )}
                    </>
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
            align: 'end',
            render: (_, record) => (
                <div className="d-flex" style={{ justifyContent: 'end' }}>
                    <Button className={styles.viewMore}>
                        <a href={getExternalUrl(`job/${record.slug}`)}>{t('viewMore')}</a>
                    </Button>
                    <Popconfirm
                        title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                        okText={t('yes')}
                        cancelText={t('no')}
                        onConfirm={() => handleDeleteRow(record.savedJobId)}
                    >
                        <DeleteOutlined className={styles.deleteBtn} />
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('savedJobs')}</Heading>

            {loading ? (
                <Loading />
            ) : data.length === 0 ? (
                <NoData
                    icon={Images.saveOutlined}
                    message={t('noDataSavedJobs')}
                    buttonText={t('goToJobs')}
                    onButtonClick={() => window.open(getExternalUrl('jobs'))}
                    showButton
                />
            ) : (
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={{
                        pageSize: 20,
                        showSizeChanger: false,
                        pageSizeOptions: ['50', '100'],
                        locale: { items_per_page: t('tablePageSelect') },
                        onChange: () => {
                            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                        },
                        style: isSmallScreen
                            ? {
                                  display: 'flex',
                                  justifyContent: 'center',
                                  marginTop: '16px',
                              }
                            : undefined,
                    }}
                    showHeader={false}
                    scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                />
            )}
        </div>
    );
};

export default SavedJobs;
