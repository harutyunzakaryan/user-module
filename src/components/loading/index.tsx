import React from 'react';
import { Spin } from '@hkarapetyan/react-component';
import styles from './Loading.module.css';

export const Loading = () => {
    return (
        <div className={styles.loadingContainer}>
            <Spin size="large" tip={'Loading'} />
        </div>
    );
}; 