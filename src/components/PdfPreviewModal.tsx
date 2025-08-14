import React, { useEffect } from 'react';
import { Modal } from '@hkarapetyan/react-component';

interface PdfPreviewModalProps {
    open: boolean;
    onClose: () => void;
    templateType: number;
    color: string;
}

const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({
    open,
    onClose,
    templateType,
    color,
}) => {
    const pdfUrl = `http://api.staff.loc/en/v4/user-pdf/render?type=${Number(templateType) + 1}&color=${encodeURIComponent(color)}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&messages=0&scrollbar=0&view=FitH`;
    
    return (
        <Modal
            open={open}
            onCancel={onClose}
            title="PDF Preview"
            footer={null}
            width="800px"
            style={{ top: 20 }}
            styles={{ body: { height: '80vh', padding: 0 } }}
        >
            <object 
                className="pdf-object-style" 
                type="application/pdf"
                key={pdfUrl}
                data={pdfUrl}
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                }}
                width="100%"
                height="100%"
                title="PDF Preview"
            >
                <param name="toolbar" value="0" />
                <param name="navpanes" value="0" />
                <param name="scrollbar" value="0" />
                <param name="statusbar" value="0" />
                <param name="messages" value="0" />
                <param name="scrollbar" value="0" />
                <param name="view" value="FitH" />
                <p>SOMETHING WRONG</p>
            </object>
        </Modal>
    );
};

export default PdfPreviewModal;
