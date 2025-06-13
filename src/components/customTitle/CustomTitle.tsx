import React from 'react';
import { theme } from '@hkarapetyan/react-component';
import styles from './CustomTitle.module.css';

interface CustomTitleProps {
    title: string;
}

export const CustomTitle: React.FC<CustomTitleProps> = ({ title }) => {
    const { token } = theme.useToken();

    return (
        <div className={styles.headingSpace}>
            <div
                style={{
                    borderColor: token.colorBorder,
                }}
                className={styles.headingParent}
            >
                <div style={{ background: token.colorBgBase }} className={styles.heading}>
                    {title}
                </div>
            </div>
        </div>
    );
};

export default CustomTitle;
