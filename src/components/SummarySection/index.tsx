import React, { useState } from 'react';
import { Form, Input } from '@hkarapetyan/react-component';
import { EditOutlined } from '@ant-design/icons';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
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
                    <CKEditor
                        editor={ClassicEditor}
                        data={value}
                        onChange={(event, editor) => {
                            const data = editor.getData();
                            setValue(data);
                        }}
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
                    <CKEditor
                        editor={ClassicEditor}
                        data={value}
                        onChange={(event, editor) => {
                            const data = editor.getData();
                            setValue(data);
                        }}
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
            <div className={styles.summaryText}>
            <span dangerouslySetInnerHTML={{ __html: summary }} />
            </div>
            <EditOutlined className={styles.editIcon} onClick={handleEdit} />
        </div>
    );
};

export default SummarySection; 