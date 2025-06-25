import React from 'react';
import { Row, Col, Grid, Typography, theme } from '@hkarapetyan/react-component';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import { useThemeMode } from '../../context/ThemeContext';

import styles from './Layout.module.css';

const Footer: React.FC<{ language: string }> = () => {
    const { t } = useTranslation();
    const { useBreakpoint } = Grid;
    const { token } = theme.useToken();
    const screens = useBreakpoint();
    const { Text } = Typography;
    const { isDark } = useThemeMode();
    return (
        <footer className={`${styles.footer}`} style={{ background: token.colorBgBase }}>
            <div className={styles.footerFlexContainer} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 24 }}>
                <div className={styles.footerFlexItem} >
                    <h4 className={styles.footerTitle}>
                        <img src={isDark() ? Images.logoDark : Images.logoSmall} alt="Logo" />
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <Link to="">
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.locationDark : Images.location}
                                    alt="Location"
                                />
                                <Text>24 Azatutyan Ave, Yerevan, Armenia</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.callDark : Images.call}
                                    alt="Call"
                                />
                                <Text>+374 11 900 901</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.callCallingDark : Images.callCalling}
                                    alt="Call Calling"
                                />
                                <Text>+374 43 901 900 (Viber, WhatsApp)</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.smsDark : Images.sms}
                                    alt="Email"
                                />
                                <Text>hello@staff.am</Text>
                            </Link>
                        </li>
                    </ul>
                    <div className={styles.apps}>
                        <img src={isDark() ? Images.appleDark : Images.apple} alt="apple" />
                        <img src={isDark() ? Images.googleDark : Images.google} alt="google" />
                    </div>
                </div>

                <div className={styles.footerFlexItem} >
                    <h4 className={styles.footerTitle}>
                        <Text className='fs-16'>{t('about')}</Text>
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <Link to="">
                                <Text>{t('ourMission')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('howWeWork')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('staffMedia')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewAllTrainings')}</Text>
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className={styles.footerFlexItem} >
                    <h4 className={styles.footerTitle}>
                        <Text className='fs-16'>{t('individuals')}</Text>
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <Link to="">
                                <Text>{t('createOnlineCV')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewAllJobs')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewAllCompanies')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewAllTrainings')}</Text>
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className={styles.footerFlexItem} >
                    <h4 className={styles.footerTitle}>
                        <Text className='fs-16'>{t('companies')}</Text>
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <Link to="">
                                <Text>{t('registerAsEmployer')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewJobPackages')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewTrainingPackages')}</Text>
                            </Link>
                        </li>
                        <li>
                            <Link to="">
                                <Text>{t('viewAllCompanies')}</Text>
                            </Link>
                        </li>
                    </ul>
                </div>

                {screens.xl && (
                    <div className={styles.footerFlexItem} >
                        <h4 className={styles.footerTitleLast}>
                            <Text className='fs-16'>{t('paymentMethods')}</Text>
                        </h4>
                        <img
                            className={styles.footerImg}
                            src={Images.paymentMethods}
                            alt="Payment Methods"
                        />
                        <h4 className={styles.footerTitleLast}>
                            <Text>{t('reviewSites')}</Text>
                        </h4>
                        <img
                            className={styles.footerImg}
                            src={Images.reviewSites}
                            alt="Review Sites"
                        />
                    </div>
                )}
            </div>

            <Row
                className={styles.footerBottomRow}
                gutter={[16, 16]}
                justify="space-between"
                align="middle"
            >
                <Col
                    xs={24}
                    md={8}
                    className={styles.footerBottomCol}
                    style={{ justifyContent: 'start' }}
                >
                    <Text>© Copyright 2016–{new Date().getFullYear()} All Rights Reserved.</Text>
                </Col>

                <Col
                    xs={24}
                    md={8}
                    className={styles.footerBottomCol}
                    style={{ textAlign: 'center' }}
                >
                    <div className={styles.terms}>
                        <Link to="">
                            <Text>{t('termsOfUse')}</Text>
                        </Link>
                        <Link to="">
                            <Text>{t('privacyPolicy')}</Text>
                        </Link>
                    </div>
                </Col>

                <Col
                    xs={24}
                    md={8}
                    className={styles.footerBottomCol}
                    style={{ textAlign: 'right' }}
                >
                    <span className={styles.socials}>
                        <img className="cursor-pointer" src={Images.facebook} alt="facebook" />
                        <img className="cursor-pointer" src={Images.linkedin} alt="linkedin" />
                        <img className="cursor-pointer" src={Images.x} alt="x" />
                        <img className="cursor-pointer" src={Images.telegram} alt="telegram" />
                        <img className="cursor-pointer" src={Images.instagram} alt="instagram" />
                        <img className="cursor-pointer" src={Images.youtube} alt="youtube" />
                    </span>
                </Col>
            </Row>
        </footer>
    );
};

export default Footer;
