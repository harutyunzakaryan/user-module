import React from 'react';
import { createRoot } from 'react-dom/client';
import { theme, Typography } from '@hkarapetyan/react-component';
import {
    CheckCircleFilled,
    ExclamationCircleFilled,
    InfoCircleFilled,
    CloseCircleFilled,
} from '@ant-design/icons';
import styles from './Message.module.css';
import { useThemeMode, ThemeProvider } from '../../context/ThemeContext';
import { CookiesProvider } from 'react-cookie';

interface MessageInstance {
    success: (content: string) => void;
    error: (content: string) => void;
    info: (content: string) => void;
    warning: (content: string) => void;
}

interface MessageProps {
    content: string;
    type: 'success' | 'error' | 'info' | 'warning';
    onClose: () => void;
}

const icons = {
    success: <CheckCircleFilled />,
    error: <CloseCircleFilled />,
    info: <InfoCircleFilled />,
    warning: <ExclamationCircleFilled />,
};

const MessageComponent: React.FC<MessageProps> = ({ content, type, onClose }) => {
    const { token } = theme.useToken();
    const { isDark } = useThemeMode();
    React.useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);
    return (
        <div
            className={`${styles.message} ${styles[type]}`}
            style={{ background: isDark() ? token.colorBgMask : '#FFF' }}
        >
            {icons[type]}
            <Typography.Text style={{ color: isDark() ? '#FFF' : 'token.colorBgBase' }}>
                {content}
            </Typography.Text>
        </div>
    );
};

let container: HTMLDivElement | null = null;

const getContainer = () => {
    if (!container) {
        container = document.createElement('div');
        container.className = styles.container;
        document.body.appendChild(container);
    }
    return container;
};

const createMessage = (): MessageInstance => {
    const show = (type: MessageProps['type'], content: string) => {
        const messageContainer = getContainer();
        const div = document.createElement('div');
        messageContainer.appendChild(div);
        const root = createRoot(div);

        const onClose = () => {
            root.unmount();
            div.remove();
            if (messageContainer.childNodes.length === 0) {
                messageContainer.remove();
                container = null;
            }
        };

        root.render(
            <CookiesProvider>
                <ThemeProvider>
                    <MessageComponent content={content} type={type} onClose={onClose} />
                </ThemeProvider>
            </CookiesProvider>,
        );
    };

    return {
        success: (content: string) => show('success', content),
        error: (content: string) => show('error', content),
        info: (content: string) => show('info', content),
        warning: (content: string) => show('warning', content),
    };
};

export const message = createMessage();
export default message;
