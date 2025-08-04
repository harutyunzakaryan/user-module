import React from 'react';
import { Row, Col, Grid, Typography, theme } from '@hkarapetyan/react-component';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Images } from '../../assets/images';
import { useThemeMode } from '../../context/ThemeContext';

import styles from './Layout.module.css';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';

const Footer: React.FC<{ language: string }> = () => {
    const { t } = useTranslation();
    const { useBreakpoint } = Grid;
    const { token } = theme.useToken();
    const screens = useBreakpoint();
    const { Text } = Typography;
    const { isDark } = useThemeMode();
    const { getExternalUrl } = useLocalizedUrl();
    return (
        <footer className={`${styles.footer}`} style={{ background: token.colorBgBase }}>
            <div
                className={styles.footerFlexContainer}
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: 24,
                }}
            >
                <div className={styles.footerFlexItem}>
                    <h4 className={styles.footerTitle}>
                        <img
                            style={isDark() ? { transform: 'scale(1.2)' } : {}}
                            src={isDark() ? Images.logoDark : Images.logoSmall}
                            alt="Logo"
                        />
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <img
                                className={styles.footerIcon}
                                src={isDark() ? Images.locationDark : Images.location}
                                alt="Location"
                            />
                            <Text>{t('addressText')}</Text>
                        </li>
                        <li>
                            <a href="tel:+37411900901" rel="noopener noreferrer">
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.callDark : Images.call}
                                    alt="Call"
                                />
                                <Text>+374 11 900 901</Text>
                            </a>
                        </li>
                        <li>
                            <a href="tel:+37411900901" rel="noopener noreferrer">
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.callCallingDark : Images.callCalling}
                                    alt="Call Calling"
                                />
                                <Text>+374 43 901 900 (Viber, WhatsApp)</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href="mailto:hello@staff.am"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    className={styles.footerIcon}
                                    src={isDark() ? Images.smsDark : Images.sms}
                                    alt="Email"
                                />
                                <Text>hello@staff.am</Text>
                            </a>
                        </li>
                    </ul>
                    <div className={styles.apps}>
                        <a
                            href="https://apps.apple.com/am/app/staff-am/id1248999636"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img src={isDark() ? Images.appleDark : Images.apple} alt="apple" />
                        </a>
                        <a
                            href="https://play.google.com/store/apps/details?id=am.staff.androidapp&hl=en&pli=1"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img src={isDark() ? Images.googleDark : Images.google} alt="google" />
                        </a>
                    </div>
                </div>

                <div className={styles.footerFlexItem}>
                    <h4 className={styles.footerTitle}>
                        <Text className="fs-16">{t('about')}</Text>
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <a
                                href={getExternalUrl('about')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('ourMission')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('how-we-work')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('howWeWork')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://staff.am/staffmedia/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('staffMedia')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('contact')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('contactUs')}</Text>
                            </a>
                        </li>
                    </ul>
                </div>

                <div className={styles.footerFlexItem}>
                    <h4 className={styles.footerTitle}>
                        <Text className="fs-16">{t('individuals')}</Text>
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <a
                                href={getExternalUrl('users/resume/profile')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('createOnlineCV')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('jobs')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('viewAllJobs')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('companies')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('viewAllCompanies')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('trainings')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('viewAllTrainings')}</Text>
                            </a>
                        </li>
                    </ul>
                </div>

                <div className={styles.footerFlexItem}>
                    <h4 className={styles.footerTitle}>
                        <Text className="fs-16">{t('companies')}</Text>
                    </h4>
                    <ul className={styles.footerList}>
                        <li>
                            <a
                                href={getExternalUrl('register')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('registerAsEmployer')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('our-packages')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('viewJobPackages')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('training-packages')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('viewTrainingPackages')}</Text>
                            </a>
                        </li>
                        <li>
                            <a
                                href={getExternalUrl('companies')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.footerLink}
                            >
                                <Text>{t('viewAllCompanies')}</Text>
                            </a>
                        </li>
                    </ul>
                </div>

                {screens.xl && (
                    <div className={styles.footerFlexItem}>
                        <h4 className={styles.footerTitleLast}>
                            <Text className="fs-16">{t('paymentMethods')}</Text>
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
                    <Text>
                        {t('copyrightLeft')}
                        {new Date().getFullYear()} {t('copyrightRight')}
                    </Text>
                </Col>

                <Col
                    xs={24}
                    md={8}
                    className={styles.footerBottomCol}
                    style={{ textAlign: 'center' }}
                >
                    <div className={styles.terms}>
                        <a
                            href={getExternalUrl('terms-of-use')}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Text>{t('termsOfUse')}</Text>
                        </a>
                        <a
                            href={getExternalUrl('privacy-policy')}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Text>{t('privacyPolicy')}</Text>
                        </a>
                    </div>
                </Col>

                <Col
                    xs={24}
                    md={8}
                    className={styles.footerBottomCol}
                    style={{ textAlign: 'right' }}
                >
                    <span className={styles.socials}>
                        <a
                            href="https://www.facebook.com/mystaff.am/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img className="cursor-pointer" src={Images.facebook} alt="facebook" />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/10556196"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img className="cursor-pointer" src={Images.linkedin} alt="linkedin" />
                        </a>
                        <a
                            href="https://x.com/staffamportal"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img className="cursor-pointer" src={Images.x} alt="x" />
                        </a>
                        <a href="https://t.me/staffam" target="_blank" rel="noopener noreferrer">
                            <img className="cursor-pointer" src={Images.telegram} alt="telegram" />
                        </a>
                        <a
                            href="https://www.instagram.com/mystaffam/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                className="cursor-pointer"
                                src={Images.instagram}
                                alt="instagram"
                            />
                        </a>
                        <a
                            href="https://www.youtube.com/channel/UC7bd9zPrwp1AK3yvJPXotwQ"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img className="cursor-pointer" src={Images.youtube} alt="youtube" />
                        </a>
                    </span>
                </Col>
            </Row>
        </footer>
    );
};

export default Footer;
