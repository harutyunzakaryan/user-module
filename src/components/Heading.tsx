import React, {ReactNode} from 'react';

interface HeadingProps {
    children: ReactNode;
    style?: React.CSSProperties;
    className?: string;
}

const Heading: React.FC<HeadingProps> = ({children, style, className}) => {
    const containerStyle: React.CSSProperties = {
        fontSize: '16px',
        fontStyle: 'normal',
        fontWeight: 600,
        lineHeight: '24px',
        marginBottom: '24px',
        ...style,
    };
    return (
        <div className={`${className}`} style={containerStyle}>
            {children}
        </div>
    );
};

export default Heading;
