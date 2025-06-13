import React from 'react';
import { Typography } from '@hkarapetyan/react-component';
import styles from './FormError.module.css';

interface ApiError {
    key: string;
    message: string;
}

interface FormErrorProps {
    error?: ApiError[] | null;
}

const FormError: React.FC<FormErrorProps> = ({ error }) => {
    if (!error || !Array.isArray(error) || error.length === 0 || !error[0]?.message) {
        return null;
    }

    return (
        <div className={styles.errorWrapper}>
            <Typography.Text type="danger" className={styles.errorText}>
                {error[0].message}
            </Typography.Text>
        </div>
    );
};

export default FormError; 