import React from 'react';
import {Row, Col, Grid} from 'antd';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import styles from './Layout.module.css';

const Footer: React.FC<{ language: string }> = ({ language }) => {
    const { t } = useTranslation();
    const { useBreakpoint } = Grid;
    const screens = useBreakpoint();
    return (
        <footer className={`${styles.customContainer} ${styles.footer}`}>
            <Row gutter={[16, 16]} justify="space-between">
                <Col xs={24} sm={12} md={4}>
                    <h4 className={styles.footerTitle}><img src={Images.logoSmall} alt="Logo" /></h4>
                    <ul className={styles.footerList}>
                        <li>
                            <Link to="/about">
                                <img className={styles.footerIcon} src={Images.location} alt="Location" />
                                24 Azatutyan Ave, Yerevan, Armenia
                            </Link>
                        </li>
                        <li>
                            <Link to="/careers">
                                <img className={styles.footerIcon} src={Images.call} alt="Call" />
                                +374 11 900 901
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact">
                                <img className={styles.footerIcon} src={Images.callCalling} alt="Call Calling" />
                                +374 43 901 900 (Viber, WhatsApp)
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact">
                                <img className={styles.footerIcon} src={Images.sms} alt="Email" />
                                hello@staff.am
                            </Link>
                        </li>
                    </ul>
                    <div className={styles.apps}>
                        <img src={Images.apple} alt="apple"/>
                        <img src={Images.google} alt="google"/>
                    </div>
                </Col>

                <Col xs={24} sm={12} md={4}>
                    <h4 className={styles.footerTitle}>{t('about')}</h4>
                    <ul className={styles.footerList}>
                        <li><Link to="/jobs">{t('ourMission')}</Link></li>
                        <li><Link to="/trainings">{t('howWeWork')}</Link></li>
                        <li><Link to="/companies">{t('staffMedia')}</Link></li>
                        <li><Link to="/companies">{t('viewAllTrainings')}</Link></li>
                    </ul>
                </Col>

                <Col xs={24} sm={12} md={4}>
                    <h4 className={styles.footerTitle}>{t('individuals')}</h4>
                    <ul className={styles.footerList}>
                        <li><Link to="/blog">{t('createOnlineCV')}</Link></li>
                        <li><Link to="/faq">{t('viewAllJobs')}</Link></li>
                        <li><Link to="/help">{t('viewAllCompanies')}</Link></li>
                        <li><Link to="/help">{t('viewAllTrainings')}</Link></li>
                    </ul>
                </Col>

                <Col xs={24} sm={12} md={4}>
                    <h4 className={styles.footerTitle}>{t('companies')}</h4>
                    <ul className={styles.footerList}>
                        <li><Link to="/">{t('registerAsEmployer')}</Link></li>
                        <li><Link to="/">{t('viewJobPackages')}</Link></li>
                        <li><Link to="/">{t('viewTrainingPackages')}</Link></li>
                        <li><Link to="/">{t('viewAllCompanies')}</Link></li>
                    </ul>
                </Col>

                {screens.lg && (
                <Col xs={24} sm={24} md={4}>
                    <h4 className={styles.footerTitleLast}>{t('paymentMethods')}</h4>
                    <img className={styles.footerImg} src={Images.paymentMethods} alt="Payment Methods" />
                    <h4 className={styles.footerTitleLast}>{t('reviewSites')}</h4>
                    <img className={styles.footerImg} src={Images.reviewSites} alt="Review Sites" />
                </Col>
                    )}
            </Row>

            <Row className={styles.footerBottomRow} gutter={[16, 16]} justify="space-between" align="middle">
                <Col xs={24} md={8} className={styles.footerBottomCol} style={{ justifyContent: 'start' }}>
                    <p>© Copyright 2016–{new Date().getFullYear()} All Rights Reserved.</p>
                </Col>

                <Col xs={24} md={8} className={styles.footerBottomCol} style={{ textAlign: 'center' }}>
                    <div className={styles.terms}>
                        <Link to="/terms">{t('termsOfUse')}</Link>
                        <Link to="/privacy">{t('privacyPolicy')}</Link>
                    </div>
                </Col>

                <Col xs={24} md={8} className={styles.footerBottomCol} style={{ textAlign: 'right' }}>
                    <span className={styles.socials}>
                        <img src={Images.facebook} alt="facebook"/>
                        <img src={Images.linkedin} alt="linkedin"/>
                        <img src={Images.x} alt="x"/>
                        <img src={Images.telegram} alt="telegram"/>
                        <img src={Images.instagram} alt="instagram"/>
                        <img src={Images.youtube} alt="youtube"/>
                    </span>
                </Col>
            </Row>
        </footer>
    );
};

export default Footer;
