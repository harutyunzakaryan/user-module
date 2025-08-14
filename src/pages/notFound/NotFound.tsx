import React, { useEffect } from 'react';
import { Images } from '../../assets/images';
import { useThemeMode } from '../../context/ThemeContext';
import { useLayout } from '../../context/LayoutContext';
import { Button, theme, Typography } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import styles from './NotFound.module.css';
import { Link } from 'react-router-dom';
import { useLocalizedUrl } from '../../hooks/useLocalizedUrl';

const NotFound: React.FC = () => {
    const { isDark } = useThemeMode();
    const { setShowSidebar } = useLayout();
    const { t } = useTranslation();
    const { getInternalUrl } = useLocalizedUrl();

    const { token } = theme.useToken();

    useEffect(() => {
        setShowSidebar(false);

        return () => {
            setShowSidebar(true);
        };
    }, [setShowSidebar]);

    return (
        <div className={styles.notFoundContainer}>
            <div className={styles.content}>
                <div
                    className={styles.title}
                    style={{
                        color: token.colorPrimary,
                    }}
                >
                    {t('pageNotFound')}
                </div>
                <Typography.Text type="secondary" className={styles.desc}>
                    {t('pageNotFoundDesc')}
                </Typography.Text>
                <img
                    className={styles.img}
                    src={isDark() ? Images.notFoundDark : Images.notFound}
                    alt="404 Page"
                />
                <Link to={getInternalUrl('create-cv')}>
                    <Button className={styles.btn} type="primary">
                        {t('goToHome')}
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
