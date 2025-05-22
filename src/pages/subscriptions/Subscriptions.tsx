import React, {useEffect}  from 'react';
import {useTranslation} from "react-i18next";
import {Row, Col, Typography} from '@hkarapetyan/react-component';
import {Images} from "../../assets/images";
import { useModal } from '../../context/ModalContext';
import { Modal } from '@hkarapetyan/react-component';
import { useClientApi } from '../../api/clientApi';
import {useThemeToken} from "../../hooks/useThemeToken";
import Heading from "../../components/Heading";
import styles from './Subscriptions.module.css';
const Subscriptions: React.FC = () => {
    const {t} = useTranslation();
    const { getFollows } = useClientApi();
    const token = useThemeToken();
    const {Text} = Typography;
    const { showModal, hideModal  } = useModal();
    useEffect(() => {
        getFollows()
            .then((clients) => {
                console.log(clients);
            })
            .catch((error) => {
                console.error('Error fetching clients:', error);
            });
    }, []);


    const MyModal = () => (
        <Modal open title="Create subscription" onCancel={hideModal} footer={null}>
            Choose a job category to follow. You can narrow your subscriptions by choosing companies and/or skills within the category
        </Modal>
    );

    return (
        <div style={{background: token.colorBgBase}}>
            <Heading>{t('subscriptions')}</Heading>
            <Text className={styles.subsciptionHeading}>{t('subsciptionHeading')}</Text>

            <Row
                justify="center"
                gutter={[16, 16]}
                className={styles.subscriptionBlock}
            >
                <Col xs={24} sm={12} md={6}>
                    <button style={{background: token.colorBgBase}} className={styles.subscriptionItem} onClick={() => showModal(<MyModal />)}>
                        <img src={Images.subCategories} alt="Categories" />
                        <Text className={styles.itemDesc}>Categories</Text>
                    </button>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <button style={{background: token.colorBgBase}} className={styles.subscriptionItem}>
                        <img src={Images.subCompanies} alt="Companies" />
                        <Text className={styles.itemDesc}>Companies</Text>
                    </button>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <button  className={styles.subscriptionItem}>
                        <img src={Images.subSkills} alt="Skills" />
                        <Text className={styles.itemDesc}>Skills</Text>
                    </button>
                </Col>
            </Row>


        </div>
    )
};

export default Subscriptions;
