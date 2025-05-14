
import React from 'react';
import styles from './NoData.module.css';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

interface NoDataProps {
    icon: string;
    message: string;
    buttonText?: string;
    onButtonClick?: () => void;
    showButton?: boolean;
}

const NoData: React.FC<NoDataProps> = ({
                                           icon,
                                           message,
                                           buttonText,
                                           onButtonClick,
                                           showButton = false,
                                       }) => {
    const navigate = useNavigate();

    return (
        <div className={styles.emptyWrapper}>
            <img className={styles.emptyIcon} src={icon} alt="No Data" />
            <div className={styles.emptyText}>{message}</div>
            {showButton && buttonText && (
                <Button className={styles.emptyButton} onClick={onButtonClick || (() => navigate('/'))}>
                    {buttonText}
                </Button>
            )}
        </div>
    );
};

export default NoData;
