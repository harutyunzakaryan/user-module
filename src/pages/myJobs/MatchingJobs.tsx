import React, { useEffect, useState } from 'react';
import { Button, Grid, Table, Typography } from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import NoData from '../../components/EmptyData';
import { useClientApi } from '../../api/clientApi';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import Heading from '../../components/Heading';
const { useBreakpoint } = Grid;
import { useFormattedDate } from '../../hooks/useFormattedDate';
import { JobItem, JobResponseItem } from '../../types/api';
import styles from './Job.module.css';
import { Loading } from '../../components/Loading';
import { useScrollToTop } from '../../hooks/useScrollToTop';

const MatchingJobs: React.FC = () => {
    const { t } = useTranslation();
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<JobItem[]>([]);
    const { getMatchingJob } = useClientApi();
    const { getExternalUrl } = useLocalizedUrl();
    const token = useThemeToken();
    const { Text } = Typography;
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    useScrollToTop();
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await getMatchingJob();
                const fetchedData: Record[] = response.map((item: JobResponseItem) => ({
                    id: item.id.toString(),
                    company: item.company_title,
                    jobTitle: item.job_title,
                    slug: item.slug,
                    deadline: item.deadline,
                    feature_image: item.company_image,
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
            render: (deadline: string) => (
                <div className={styles.companyCell}>
                    <img src={Images.calendarOutlined} alt="calendar" />
                    <Text>{formatDate(deadline)}</Text>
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
                <Button className={styles.viewMore}>
                    <a href={getExternalUrl(`job/${record.slug}`)}>{t('viewMore')}</a>
                </Button>
            ),
        },
    ];

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('matchingJobs')}</Heading>

            {loading ? (
                <Loading />
            ) : data.length === 0 ? (
                <NoData
                    icon={Images.mailOutlined}
                    message={t('noDataMatchingJobs')}
                    buttonText={t('goToJobs')}
                    showButton
                    onButtonClick={() => window.open(getExternalUrl('jobs'))}
                />
            ) : (
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={{
                        pageSize: 20,
                        showSizeChanger: false,
                        locale: { items_per_page: t('tablePageSelect') },
                        pageSizeOptions: ['50', '100'],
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

export default MatchingJobs;
