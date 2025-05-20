import { theme } from '@hkarapetyan/react-component';

export const useThemeToken = () => {
    const { token } = theme.useToken();

    return token;
};
