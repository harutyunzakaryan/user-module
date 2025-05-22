import React from 'react';

import {Button, Typography} from '@hkarapetyan/react-component';
import {useNavigate} from 'react-router-dom';
import styles from './NoData.module.css';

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
    const {Text} = Typography;
    return (
        <div className={styles.emptyWrapper}>
            <img className={styles.emptyIcon} src={icon} alt="No Data"/>
            <Text className={styles.emptyText}>{message}</Text>
            {showButton && buttonText && (
                <Button onClick={onButtonClick || (() => navigate('/'))}>
                    {buttonText}
                </Button>
            )}
        </div>
    );
};

export default NoData;
