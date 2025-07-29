import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Row, Col, Typography, Button, Space, Popconfirm } from '@hkarapetyan/react-component';
import message from '../../components/Message';
import NoData from '../../components/EmptyData';
import { useClientApi } from '../../api/clientApi';
import { Images } from '../../assets/images';
import HtmlView from '../../components/HtmlView';
import { useThemeToken } from '../../hooks/useThemeToken';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';
import Heading from '../../components/Heading';
import type { TrainingResponseItem, TrainingItem } from '../../types/api';
import styles from '../myTrainings/Trainings.module.css';
import { Loading } from '../../components/Loading';
import { removeHtmlEntities } from '../../utils/helper';

const LikedTrainings: React.FC = () => {
    const { t } = useTranslation();
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<TrainingItem[]>([]);
    const { getLikedTrainings, removeLikedTrainings } = useClientApi();
    const { Title, Text, Paragraph } = Typography;
    const token = useThemeToken();
    const { getExternalUrl } = useLocalizedUrl();
    const handleDeleteRow = async (key: string, like_id: number) => {
        try {
            setData((prev) => prev.filter((item) => item.id !== key));
            await removeLikedTrainings(like_id);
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
                const response = await getLikedTrainings();
                const fetchedData: TrainingItem[] = response.trainings.map(
                    (item: TrainingResponseItem) => ({
                        id: item.id.toString(),
                        company: item.dataInfo.title,
                        jobTitle: item.dataInfo.title,
                        shortDescription: item.companyInfo.title,
                        fullDescription: item.dataInfo.description,
                        status: item.status_title,
                        date: item.date,
                        deadline: item.deadline,
                        feature_image: item.feature_image,
                        city: item?.city?.name,
                        slug: item?.dataInfo?.slug,
                        date_on_request: item?.date_on_request,
                        training_type_id: item.training_type_id,
                        is_free: item.is_free,
                        fee: item?.fee,
                        currencyInfoName: item?.currencyInfo?.name,
                        like_id: item.like_id,
                        package_id: item.companyInfo.package_id,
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
    return (
        <div style={{ background: token.colorBgBase }}>
            <Heading>{t('likedTrainings')}</Heading>

            {loading ? (
                <Loading />
            ) : data.length === 0 ? (
                <NoData
                    icon={Images.likeOutlined}
                    message={t('noDataLikedTrainings')}
                    buttonText={t('goToTrainings')}
                    onButtonClick={() => window.open(getExternalUrl('trainings'))}
                    showButton
                />
            ) : (
                data.map((training) => (
                    <div key={training.id} className="p-16">
                        {[2, 1, 0].includes(Number(training.package_id)) && (
                            <div className={styles.labelPartner}>{t('partner')}</div>
                        )}
                        <Row gutter={16} align="top">
                            <Col>
                                <img
                                    className={styles.img}
                                    src={training.feature_image}
                                    alt={'training.title'}
                                />
                            </Col>
                            <Col flex="auto">
                                <Title
                                    className={`${styles.itemTitle} fs-14 ${styles.companyEllipsis}`}
                                    level={5}
                                >
                                    {removeHtmlEntities(training.company)}
                                </Title>
                                <Text className={styles.shortDescription} type="secondary">
                                    {training.shortDescription}
                                </Text>
                                <Text color="success" className={styles.priceBlock}>
                                    {t('price')}:{' '}
                                    {training.is_free
                                        ? t('free')
                                        : training.fee + ' ' + training.currencyInfoName}
                                </Text>
                            </Col>
                        </Row>

                        <Row className="mt-16">
                            <Col span={24}>
                                <div className={styles.fullDescription}>
                                    {' '}
                                    <HtmlView
                                        customStyle={{ color: token.colorText }}
                                        html={training.fullDescription}
                                    />
                                </div>
                            </Col>
                        </Row>

                        <Row justify="space-between" align="middle" className="mt-12">
                            <Col span={24} md={12}>
                                <Space className={styles.responsiveStack} direction="horizontal">
                                    <div className={styles.responsiveStackRow}>
                                        <div className="d-flex">
                                            <img src={Images.bookOutlined} alt={'Book'} />
                                        </div>
                                        <span className={styles.tabs}>
                                            {t(`trainingType${training.training_type_id}`)}
                                        </span>
                                    </div>
                                    <div className={styles.responsiveStackRow}>
                                        <div className="d-flex">
                                            <img src={Images.calendarOutlined} alt={'Calendar'} />
                                        </div>
                                        <span className={styles.tabs}>
                                            {training.date_on_request
                                                ? t('onRequest')
                                                : training.date}
                                        </span>
                                    </div>
                                    {([5, 1, 0].includes(training?.training_type_id) ||
                                        training.city) && (
                                        <div className={styles.responsiveStackRow}>
                                            <div className="d-flex">
                                                <img src={Images.environmentOutlined} alt="Env" />
                                            </div>
                                            <span className={styles.tabs}>
                                                {training.city
                                                    ? training.city
                                                    : [5, 1, 0].includes(training?.training_type_id)
                                                      ? t('online')
                                                      : ''}
                                            </span>
                                        </div>
                                    )}
                                </Space>
                            </Col>
                        </Row>
                        <Row>
                            <Col span={24} md={24} className={styles.responsiveButtons}>
                                <Popconfirm
                                    title={
                                        <span
                                            dangerouslySetInnerHTML={{ __html: t('confirmDelete') }}
                                        />
                                    }
                                    onConfirm={() => handleDeleteRow(training.id, training.like_id)}
                                    okText={t('yes')}
                                    cancelText={t('no')}
                                >
                                    <Button className={`${styles.deleteButton} fs-12`}>
                                        {t('delete')}
                                    </Button>
                                </Popconfirm>
                                <Button>
                                    <a
                                        className="fs-12"
                                        href={getExternalUrl(`trainings/${training.slug}`)}
                                    >
                                        {t('viewMore')}
                                    </a>
                                </Button>
                            </Col>
                        </Row>
                    </div>
                ))
            )}
        </div>
    );
};

export default LikedTrainings;
