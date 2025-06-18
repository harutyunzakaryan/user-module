import React, { useState } from 'react';
import { Form, Input } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import styles from './SummarySection.module.css';

interface SummarySectionProps {
    summary: string | undefined;
    onEdit: () => void;
}

const SummarySection: React.FC<SummarySectionProps> = ({ summary, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);

    const handleEdit = () => {
        setIsEditing(true);
        onEdit();
    };

    if (!summary && !isEditing) {
        return (
            <Form.Item name="summary" rules={[{ required: true, message: 'Required' }]}>
                <Input.TextArea rows={4} placeholder="Text area" />
            </Form.Item>
        );
    }

    if (isEditing) {
        return (
            <Form.Item name="summary" rules={[{ required: true, message: 'Required' }]}>
                <Input.TextArea rows={4} placeholder="Text area" />
            </Form.Item>
        );
    }

    return (
        <div className={styles.summaryContainer}>
            <div className={styles.summaryText}>{summary}</div>
            <EditOutlined className={styles.editIcon} onClick={handleEdit} />
        </div>
    );
};

export default SummarySection; 