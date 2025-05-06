
import api from './api';

export const authService = async () => {
    try {
        const response = await api.get('/token');
        return response.data;
    } catch (error) {
        console.error('Error fetching token:', error);
        throw error;
    }
};
