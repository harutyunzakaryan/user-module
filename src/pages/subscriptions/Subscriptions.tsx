import React, {useEffect}  from 'react';
import {useTranslation} from "react-i18next";
import styles from './Subscriptions.module.css';
import { Row, Col } from 'antd';
import {Images} from "../../assets/images";
import { useModal } from '../../context/ModalContext';
import { Modal } from 'antd';
import { useClientApi } from '../../api/clientApi';
const Subscriptions: React.FC = () => {
    const {t} = useTranslation();
    const { getFollows } = useClientApi();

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
    const { showModal, hideModal  } = useModal();
    return (
        <div>
            <h2 className={styles.title}>{t('subscriptions')}</h2>

            <div className={styles.subsciptionHeading}>{t('subsciptionHeading')}</div>

            <Row
                justify="center"
                gutter={[16, 16]}
                className={styles.subscriptionBlock}
            >
                <Col xs={24} sm={12} md={6}>
                    <div className={styles.subscriptionItem} onClick={() => showModal(<MyModal />)}>
                        <img src={Images.subCategories} alt="Categories" />
                        <div className={styles.itemDesc}>Categories</div>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <div className={styles.subscriptionItem}>
                        <img src={Images.subCompanies} alt="Companies" />
                        <div className={styles.itemDesc}>Companies</div>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <div className={styles.subscriptionItem}>
                        <img src={Images.subSkills} alt="Skills" />
                        <div className={styles.itemDesc}>Skills</div>
                    </div>
                </Col>
            </Row>


        </div>
    )
};

export default Subscriptions;
