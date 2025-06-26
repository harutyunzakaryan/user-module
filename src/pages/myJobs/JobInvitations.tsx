import React, { useEffect, useState } from 'react';
import { Button, Grid, Popconfirm, Table, Typography } from '@hkarapetyan/react-component';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import NoData from '../../components/EmptyData';
import { DeleteOutlined } from '@ant-design/icons';
import { useThemeToken } from '../../hooks/useThemeToken';
import Heading from '../../components/Heading';
import { JobItem, JobResponseItem } from '../../types/api';
import { useClientApi } from '../../api/clientApi';
import message from '../../components/Message';

import styles from './Job.module.css';
import { Loading } from '../../components/Loading';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import { useFormattedDate } from '../../hooks/useFormattedDate';

const JobInvitations: React.FC = () => {
    const USER_STATUS = {
        APPLY_ACTION: 1,
        SKIP_ACTION: 2,
        REJECT_ACTION: 3,
    };
    const { t } = useTranslation();
    const { useBreakpoint } = Grid;
    const token = useThemeToken();
    const [loading, setLoading] = useState<boolean>(false);
    const screens = useBreakpoint();
    const isSmallScreen = !screens.md;
    const { getInvitationJob } = useClientApi();
    const [data, setData] = useState<JobItem[]>([]);
    const { updateInvitationJobAction, removeInvitationJob } = useClientApi();
    const { Text } = Typography;
    const scrollToTop = useScrollToTop();
    const formatDate = useFormattedDate();
    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await getInvitationJob();

            const fetchedData: JobItem[] = (response as JobResponseItem[]).map(
                (item: JobResponseItem) => ({
                    id: item.id.toString(),
                    company: item.company_title,
                    jobTitle: item.job_title,
                    slug: item.slug,
                    deadline: item.deadline,
                    image: item.image,
                    actionTitle: item.actionTitle,
                    user_action: item.user_action,
                    isActive: item.isActive,
                    title: item.title,
                    created_at: item.created_at,
                }),
            );
            setData(fetchedData);
            setLoading(false);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDeleteRow = async (id: string) => {
        try {
            setData((prev) => prev.filter((item) => item.id !== id));
            await removeInvitationJob(Number(id));
            message.success(t('success'));
        } catch (error) {
            console.error('Failed to delete:', error);
            message.error(t('error'));
        }
    };

    const handleAction = async (id: string, action: number) => {
        try {
            await updateInvitationJobAction({ id: id, user_action: action });
            message.success(t('success'));
            fetchData();
        } catch (error) {
            console.error('Failed to update:', error);
            message.error(t('error'));
        }
    };

    const columns: ColumnsType<JobItem> = [
        {
            title: t('Company'),
            dataIndex: 'company',
            key: 'company',
            render: (text: string, record: JobItem) => (
                <div className={styles.companyCell}>
                    <img src={record.image} alt="company" className={styles.companyIcon} />
                    <div>
                        <div className={styles.jobTitle}>{record.title}</div>
                        <div className={styles.company}>{record.company}</div>
                    </div>
                </div>
            ),
        },
        {
            title: t('Date'),
            dataIndex: 'date',
            key: 'date',
            render: (_, record: JobItem) => (
                <div className={styles.companyCell}>
                    <div>
                        {!record.isActive ? (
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
                                        : formatDate(record.created_at)}
                                </Text>
                            </div>
                        )}
                    </div>
                </div>
            ),
        },
        {
            title: '',
            dataIndex: 'buttons',
            key: 'buttons',
            render: (_, record) => {
                if (record.userAction === null && record.isActive) {
                    return (
                        <div className="d-flex gap-8" style={{ justifyContent: 'end' }}>
                            <Popconfirm
                                title={
                                    <span
                                        dangerouslySetInnerHTML={{ __html: t('confirmReject') }}
                                    />
                                }
                                okText={t('yes')}
                                cancelText={t('no')}
                                onConfirm={() => handleAction(record.id, USER_STATUS.REJECT_ACTION)}
                            >
                                <Button type="primary" color="danger" variant="outlined">
                                    <img className="mr-2" src={Images.reject} alt="reject" />{' '}
                                    {t('reject')}
                                </Button>
                            </Popconfirm>
                            <Popconfirm
                                title={
                                    <span dangerouslySetInnerHTML={{ __html: t('confirmSkip') }} />
                                }
                                okText={t('yes')}
                                cancelText={t('no')}
                                onConfirm={() => handleAction(record.id, USER_STATUS.SKIP_ACTION)}
                            >
                                <Button
                                    type="primary"
                                    color="gold"
                                    className={styles.skipButton}
                                    variant="outlined"
                                >
                                    <img className="mr-2" src={Images.skip} alt="skip" />{' '}
                                    {t('skip')}
                                </Button>
                            </Popconfirm>
                            <Popconfirm
                                title={
                                    <span dangerouslySetInnerHTML={{ __html: t('confirmApply') }} />
                                }
                                okText={t('yes')}
                                cancelText={t('no')}
                                onConfirm={() => handleAction(record.id, USER_STATUS.APPLY_ACTION)}
                            >
                                <Button type="primary" color="green" variant="outlined">
                                    <img className="mr-2" src={Images.apply} alt="apply" />{' '}
                                    {t('apply')}
                                </Button>
                            </Popconfirm>
                        </div>
                    );
                }

                if (record.actionTitle) {
                    let color = '';
                    let icon = null;
                    if (record.user_action == 1) {
                        color = '#49aa19';
                        icon = <img className="mr-8" src={Images.apply} alt="applied" />;
                    } else if (record.user_action == 2) {
                        color = '#fc8130';
                        icon = <img className="mr-8" src={Images.skip} alt="skipped" />;
                    } else if (record.user_action == 3) {
                        color = '#e85550';
                        icon = <img className="mr-8" src={Images.reject} alt="rejected" />;
                    }
                    if (color && icon) {
                        return (
                            <span
                                className="fs-14"
                                style={{
                                    color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'end',
                                }}
                            >
                                {icon}
                                {record.actionTitle}
                            </span>
                        );
                    }

                    return (
                        <span
                            className="fs-14"
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'end' }}
                        >
                            {record.actionTitle}
                        </span>
                    );
                }

                return null;
            },
        },
        {
            title: '',
            key: 'delete',
            align: 'end',
            render: (_, record) => (
                <Popconfirm
                    title={<span dangerouslySetInnerHTML={{ __html: t('confirmDelete') }} />}
                    okText={t('yes')}
                    cancelText={t('no')}
                    onConfirm={() => handleDeleteRow(record.id)}
                >
                    <DeleteOutlined className={styles.deleteBtn} />
                </Popconfirm>
            ),
        },
    ];

    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('jobInvitations')}</Heading>

            {loading ? (
                <Loading />
            ) : data.length === 0 ? (
                <NoData icon={Images.mailOutlined} message={t('noDataJobInvitations')} />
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
                            scrollToTop();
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

export default JobInvitations;
