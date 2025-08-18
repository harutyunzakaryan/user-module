import React, { useEffect, useState } from 'react';
import { Button, Popconfirm, Table, Typography, Grid } from '@hkarapetyan/react-component';
import message from '../../components/Message';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import NoData from '../../components/EmptyData';
import { useClientApi } from '../../api/clientApi';
import { DeleteOutlined } from '@ant-design/icons';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import Heading from '../../components/Heading';
const { useBreakpoint } = Grid;
import { useFormattedDate } from '../../hooks/useFormattedDate';
import styles from './History.module.css';
import { Loading } from '../../components/Loading';
import { useScrollToTop } from '../../hooks/useScrollToTop';

interface ApplicantResponseItem {
    id: number;
    company_title: string;
    job_announcement_title: string;
    status_title: string;
    date: string;
    deadline: string;
    slug: string;
}
interface HistoryRecord {
    key: string;
    company: string;
    jobTitle: string;
    status: string;
    date: string;
    deadline: string;
    slug: string;
}

const History: React.FC = () => {
    const { getApplicant, removeApplicant, removeBulkApplicant } = useClientApi();
    const { t } = useTranslation();
    const [data, setData] = useState<HistoryRecord[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const token = useThemeToken();
    const { getExternalUrl } = useLocalizedUrl();
    const { Text } = Typography;
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const formatDate = useFormattedDate();
    useScrollToTop();
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await getApplicant();
                const fetchedData: HistoryRecord[] = (response as ApplicantResponseItem[]).map(
                    (item) => ({
                        key: item.id.toString(),
                        company: item.company_title,
                        jobTitle: item.job_announcement_title,
                        status: item.status_title,
                        date: item.date,
                        deadline: item.deadline,
                        slug: item.slug,
                    }),
                );
                setData(fetchedData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching applicants:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleDeleteRow = async (key: string) => {
        try {
            setData((prev) => prev.filter((item) => item.key !== key));
            await removeApplicant(Number(key));
            message.success(t('success'));
        } catch (error) {
            console.error('Failed to delete:', error);
            message.error(t('error'));
        }
    };

    const handleBulkDelete = async () => {
        if (selectedRowKeys.length === 0) return;
        try {
            const ids = selectedRowKeys.map((key) => Number(key));
            await removeBulkApplicant(ids);
            setData((prev) => prev.filter((item) => !selectedRowKeys.includes(item.key)));
            setSelectedRowKeys([]);
            message.success(t('success'));
        } catch (error) {
            console.error('Failed to delete:', error);
            message.error(t('error'));
        }
    };

    const columns: ColumnsType<HistoryRecord> = [
        {
            title: t('company'),
            dataIndex: 'company',
            key: 'company',
            render: (company: string) => <Text>{company}</Text>,
        },
        {
            title: t('jobTitle'),
            dataIndex: 'jobTitle',
            key: 'jobTitle',
            render: (jobTitle: string) => <Text>{jobTitle}</Text>,
        },
        {
            title: t('status'),
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => <Text>{t(status)}</Text>,
        },
        {
            title: t('date'),
            dataIndex: 'date',
            key: 'date',
            render: (date: string) => <Text>{formatDate(date)}</Text>,
        },
        {
            title: t('deadline'),
            dataIndex: 'deadline',
            key: 'deadline',
            render: (deadline: string) => <Text>{formatDate(deadline)}</Text>,
        },
        {
            title: '',
            key: 'delete',
            align: 'center',
            render: (_, record) => (
                <div className="d-flex gap-8" style={{ justifyContent: 'end' }}>
                    <Button className="m-6">
                        <a href={getExternalUrl(`job/${record.slug}`)}>{t('viewMore')}</a>
                    </Button>
                    <Popconfirm
                        title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                        onConfirm={() => handleDeleteRow(record.key)}
                        okText={t('yes')}
                        cancelText={t('no')}
                    >
                        <DeleteOutlined className={styles.deleteBtn} />
                    </Popconfirm>
                </div>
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
            row: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
                <tr {...props} className={styles.tableTitle} />
            ),
        },
    };

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('applicationHistory')}</Heading>

            {loading ? (
                <Loading />
            ) : data.length === 0 ? (
                <NoData
                    icon={Images.historyOutlined}
                    message={t('noDataHistory')}
                    buttonText={t('applyForJob')}
                    onButtonClick={() => window.open(getExternalUrl('jobs'))}
                    showButton
                />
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
                            okText={t('yes')}
                            cancelText={t('no')}
                            disabled={selectedRowKeys.length === 0}
                        >
                            <Button disabled={selectedRowKeys.length === 0} className="mb-16">
                                <img src={Images.trashIcon} alt="Trash" />
                                {t('clear')}
                            </Button>
                        </Popconfirm>
                    </div>

                    <Table
                        rowSelection={rowSelection}
                        columns={columns}
                        dataSource={data}
                        components={components}
                        scroll={isSmallScreen ? { x: 'max-content' } : undefined}
                        pagination={{
                            pageSize: 10,
                            showSizeChanger: false,
                            locale: { items_per_page: t('tablePageSelect') },
                            pageSizeOptions: ['10', '20'],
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
                    />
                </>
            )}
        </div>
    );
};

export default History;
