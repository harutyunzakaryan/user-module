import React from 'react';
import { Images } from '../../assets/images';
import { useThemeMode } from '../../context/ThemeContext';
const NotFound: React.FC = () => {
    const { isDark } = useThemeMode();

    return <img src={isDark() ? Images.notFoundDark : Images.notFound} alt="404 Page" />;
};

export default NotFound;
