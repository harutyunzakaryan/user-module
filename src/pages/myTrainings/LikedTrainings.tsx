import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from '../myTrainings/Trainings.module.css';
import bookOutlined from '../../assets/bookOutlined.svg';
import calendarOutlined from '../../assets/calendarOutlined.svg';
import environmentOutlined from '../../assets/environmentOutlined.svg';
import udemy from '../../assets/udemy.png';
import { Row, Col, Typography, Button, Space } from 'antd';
import likeOutlined from '../../assets/likeOutlined.svg';
import {useNavigate} from "react-router-dom";
import NoData from "../../components/noData/NoData";

const { Title, Text, Paragraph } = Typography;

const LikedTrainings: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
//    const trainings = [];

    const trainings = [
        {
            id: 1,
            image: udemy,
            title: 'Learn Blender 3D Modeling for Unity Video Game Development',
            shortDescription: 'Udemy',
            fullDescription:
                "This course was designed for Unity developers who want to extend their capabilities to include 3D modeling in Blender. Whether you're interested in designing unique 3D props for your games, building awesome levels, or tweaking your existing Unity Assets, this course can...",
            icons: [
                { icon: bookOutlined, label: 'eLearning' },
                { icon: calendarOutlined, label: 'onRequest' },
                { icon: environmentOutlined, label: 'online' },
            ],
        },
        {
            id: 2,
            image: udemy,
            title: 'Learn Blender 3D Modeling for Unity Video Game Development',
            shortDescription: 'Udemy',
            fullDescription:
                "This course was designed for Unity developers who want to extend their capabilities to include 3D modeling in Blender. Whether you're interested in designing unique 3D props for your games, building awesome levels, or tweaking your existing Unity Assets, this course can...",
            icons: [
                { icon: bookOutlined, label: 'eLearning' },
                { icon: calendarOutlined, label: 'onRequest' },
                { icon: environmentOutlined, label: 'online' },
            ],
        },
    ];

    return (
        <div>
            <h2 className={styles.title}>{t('likedTrainings')}</h2>

            {trainings.length === 0 ? (
                <NoData
                    icon={likeOutlined}
                    message={t('noDataLikedTrainings')}
                    buttonText={t('goToTrainings')}
                    onButtonClick={() => navigate('/jobs')}
                    showButton
                />
            ) : (
                trainings.map((training) => (
                    <div key={training.id} style={{ padding: 16 }}>
                        <Row gutter={16} align="top">
                            <Col>
                                <img
                                    className={styles.img}
                                    src={training.image}
                                    alt={training.title}
                                    style={{ width: 50, height: 50, borderRadius: 4 }}
                                />
                            </Col>
                            <Col flex="auto">
                                <Title className={styles.itemTitle} level={5}>
                                    {training.title}
                                </Title>
                                <Text className={styles.shortDescription} type="secondary">
                                    {training.shortDescription}
                                </Text>
                            </Col>
                        </Row>

                        <Row style={{ marginTop: 16 }}>
                            <Col span={24}>
                                <Paragraph className={styles.fullDescription}>{training.fullDescription}</Paragraph>
                            </Col>
                        </Row>

                        <Row justify="space-between" align="middle" style={{ marginTop: 10 }}>
                            <Col>
                                <Space>
                                    {training.icons.map((item, index) => (
                                        <React.Fragment key={index}>
                                            <img src={item.icon} alt={item.label} />
                                            <span className={styles.tabs}>{t(item.label)}</span>
                                        </React.Fragment>
                                    ))}
                                </Space>
                            </Col>
                            <Col>
                                <Button className={styles.deleteButton}>{t('delete')}</Button>
                                <Button>{t('viewMore')}</Button>
                            </Col>
                        </Row>
                    </div>
                ))
            )}
        </div>
    );
};

export default LikedTrainings;
