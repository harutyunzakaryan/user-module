import React, { useState } from 'react';
import { Form, Input } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import styles from './SummarySection.module.css';

interface SummarySectionProps {
    summary: string | undefined;
    onEdit: () => void;
    onSave?: (summary: string) => void;
}

const SummarySection: React.FC<SummarySectionProps> = ({ summary, onEdit, onSave }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(summary || '');

    const handleEdit = () => {
        setIsEditing(true);
        onEdit();
    };

    const handleSave = () => {
        if (onSave) onSave(value);
        setIsEditing(false);
    };

    if (!summary && !isEditing) {
        return (
            <div>
                <Form.Item name="summary" rules={[{ required: true, message: 'Required' }]}> 
                    <Input.TextArea
                        rows={4}
                        placeholder="Text area"
                        value={value}
                        onChange={e => setValue(e.target.value)}
                    />
                </Form.Item>
                {onSave && (
                    <button type="button" onClick={handleSave} className={styles.saveBtn}>Save</button>
                )}
            </div>
        );
    }

    if (isEditing) {
        return (
            <div>
                <Form.Item name="summary" rules={[{ required: true, message: 'Required' }]}> 
                    <Input.TextArea
                        rows={4}
                        placeholder="Text area"
                        value={value}
                        onChange={e => setValue(e.target.value)}
                    />
                </Form.Item>
                {onSave && (
                    <button type="button" onClick={handleSave} className={styles.saveBtn}>Save</button>
                )}
            </div>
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