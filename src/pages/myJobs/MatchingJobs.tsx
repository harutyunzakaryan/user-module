import React, {useEffect, useState} from 'react';
import {Button, Grid, Spin, Table, Typography} from '@hkarapetyan/react-component';
import type {ColumnsType} from 'antd/es/table';
import {useTranslation} from 'react-i18next';
import {Images} from "../../assets/images";
import NoData from "../../components/noData/NoData";
import {useClientApi} from "../../api/clientApi";
import {useThemeToken} from "../../hooks/useThemeToken";
import {useLocalizedUrl} from "../../hooks/useLocalizedUrl";
import Heading from "../../components/Heading";
const { useBreakpoint } = Grid;
import {useFormattedDate} from "../../hooks/useFormattedDate";
import styles from './Job.module.css';

interface MatchingJobResponseItem {
    id: number | string;
    company_title: string;
    job_title: string;
    slug: string;
    deadline: string;
    company_image: string;
}
interface Record {
    id: string;
    company: string;
    jobTitle: string;
    deadline: string;
    feature_image: string;
    slug: string;
}

const MatchingJobs: React.FC = () => {
    const {t} = useTranslation();
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<Record[]>([]);
    const {getMatchingJob} = useClientApi();
    const {getExternalUrl} = useLocalizedUrl();
    const token = useThemeToken();
    const {Text} = Typography;
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    useEffect(() => {

        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await getMatchingJob();
                const fetchedData: Record[] = response.map((item: MatchingJobResponseItem) => ({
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
            }
        };
        fetchData();
    }, []);


    const columns: ColumnsType<Record> = [
        {
            title: t('Company'),
            dataIndex: 'company',
            key: 'company',
            render: (text: string, record: Record) => (
                <div className={styles.companyCell}>
                    <img src={record.feature_image} alt="company" className={styles.companyIcon}/>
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
                    <img src={Images.calendarOutlined} alt="calendar"/>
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
            align: 'center',
            render: (_, record) => (
                <Button className={styles.viewMore}><a href={getExternalUrl(`job/${record.slug}`)}>{t('viewMore')}</a></Button>
            ),
        }
    ];


    return (
        <div style={{background: token.colorBgBase}}>
            <Heading>{t('matchingJobs')}</Heading>

            {loading ? (
                <div className={styles.loadingContainer}>
                    <Spin size="large" tip={'Loading'}/>
                </div>

            ) : data.length === 0 ? (
                <NoData
                    icon={Images.historyOutlined}
                    message={t('noDataMatchingJobs')}
                />
            ) : (
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={{
                        pageSize: 20,
                        showSizeChanger: true,
                        pageSizeOptions: ['50', '100'],
                    }}
                    showHeader={false}
                    scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                />
            )}
        </div>
    );
};

export default MatchingJobs;
