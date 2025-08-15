import { parsePhoneNumber, isValidPhoneNumber, getCountries, getCountryCallingCode as _getCountryCallingCode, CountryCode } from 'libphonenumber-js';
import React from 'react';

export const getCountryCallingCode = _getCountryCallingCode;

export type { CountryCode };

export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const validateEmail = (email: string): boolean => {
    return emailRegex.test(email);
};

export const validatePhoneNumber = (phoneNumber: string, countryCode: CountryCode = 'US'): boolean => {
    try {
        return isValidPhoneNumber(phoneNumber, countryCode);
    } catch {
        return false;
    }
};

export const formatPhoneNumber = (phoneNumber: string, countryCode: CountryCode = 'US'): string => {
    try {
        const parsed = parsePhoneNumber(phoneNumber, countryCode);
        return parsed.formatInternational();
    } catch {
        return phoneNumber;
    }
};

interface CountryOption {
    label: React.ReactNode;
    value: CountryCode;
    callingCode: string;
}

export const getCountryOptions = (): CountryOption[] => {
    return getCountries().map((country: CountryCode) => {
        const callingCode = getCountryCallingCode(country);
        return {
            label: React.createElement('span', { key: country, style: { display: 'flex', alignItems: 'center', gap: '8px' } },
                React.createElement('img', { 
                    src: `https://flagcdn.com/24x18/${country.toLowerCase()}.png`,
                    alt: country,
                    style: { 
                        width: '24px',
                        height: '18px',
                        objectFit: 'cover',
                        verticalAlign: 'middle'
                    }
                }),
                `${country} (+${callingCode})`
            ),
            value: country,
            callingCode: callingCode
        };
    });
};

export const extractCountryFromPhone = (phoneNumber: string): string | null => {
    try {
        const parsed = parsePhoneNumber(phoneNumber);
        return parsed.country || null;
    } catch {
        return null;
    }
};

export const emailValidationRule = {
    validator: (_: any, value: string) => {
        if (!value) {
            return Promise.resolve();
        }
        if (!validateEmail(value)) {
            return Promise.reject(new Error('Please enter a valid email address'));
        }
        return Promise.resolve();
    }
};

export const phoneValidationRule = (countryCode: CountryCode = 'US', t?: (key: string) => string) => ({
    validator: (_: any, value: string) => {
        if (!value) {
            return Promise.resolve();
        }
        if (!validatePhoneNumber(value, countryCode)) {
            const errorMessage = t ? t('validPhone') : 'Please enter a valid phone number';
            return Promise.reject(new Error(errorMessage));
        }
        return Promise.resolve();
    }
}); 