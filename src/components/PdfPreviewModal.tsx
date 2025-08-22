import React, { useEffect } from 'react';
import { Modal, Button } from '@hkarapetyan/react-component';
import { Trans, useTranslation } from 'react-i18next';
// @ts-ignore
import { Buffer } from 'buffer';
// @ts-ignore
import moment from 'moment';
import { useAppSelector } from '../store/hooks';

interface PdfPreviewModalProps {
    open: boolean;
    onClose: () => void;
    onBack?: () => void;
    templateType: number;
    color: string;
}

const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({
    open,
    onClose,
    onBack,
    templateType,
    color,
}) => {
    const { user } = useAppSelector((state) => state.auth);
    const { i18n } = useTranslation();

    const mysqlFormat = (date: any) => {
        return moment(date).format('YYYY-MM-DD');
    };

    const encodedAuth = new Buffer(
        `${user?.struct_id}:${user?.auth_key}:staff.am:${mysqlFormat(new Date())}`,
    ).toString('base64');

    const pdfUrl = `${import.meta.env.VITE_API_BASE_URL}${i18n.language}/v4/user-pdf/render?type=${Number(templateType) + 1}&color=${encodeURIComponent(color)}&auth=${encodedAuth}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&messages=0&scrollbar=0&view=FitH`;
    const pdfUrlDownload = `${import.meta.env.VITE_API_BASE_URL}${i18n.language}/v4/user-pdf/render?type=${Number(templateType) + 1}&color=${encodeURIComponent(color)}&download=true&auth=${encodedAuth}`;
    const { t } = useTranslation();

    const handleDownload = () => {
        window.open(pdfUrlDownload, '_blank', 'noopener,noreferrer');
    };
    return (
        <Modal
            open={open}
            onCancel={onClose}
            title={t('previewDownload')}
            footer={[
                <Button
                    key="back"
                    onClick={() => {
                        onClose();
                        if (onBack) onBack();
                    }}
                >
                    {t('back')}
                </Button>,
                <Button key="download" type="primary" onClick={handleDownload}>
                    {t('download')}
                </Button>,
            ]}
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
                title={t('preview')}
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
