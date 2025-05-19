import React, { ReactNode } from 'react';

interface ContainerProps {
    children: ReactNode;
    style?: React.CSSProperties;
    className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, style, className }) => {
    const containerStyle: React.CSSProperties = {
        maxWidth: 1140,
        margin: '0 auto',
        paddingLeft: 15,
        paddingRight: 15,
        width: '100%',
        boxSizing: 'border-box',
        ...style,
    };

    return (
        <div className={className} style={containerStyle}>
            {children}
        </div>
    );
};

export default Container;
