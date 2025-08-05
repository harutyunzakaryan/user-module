import React, { useState, useEffect } from 'react';
import { Select, Input, Space } from '@hkarapetyan/react-component';
import { getCountryOptions, extractCountryFromPhone, CountryCode } from '../../utils/validation';

import styles from './PhoneInput.module.css';

interface PhoneInputProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    countryCode?: CountryCode;
    onCountryChange?: (countryCode: CountryCode) => void;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
    value = '',
    onChange,
    placeholder = 'Enter phone number',
    className,
    disabled = false,
    countryCode = 'AM',
    onCountryChange
}) => {
    const [selectedCountry, setSelectedCountry] = useState<CountryCode>(countryCode);
    const [phoneNumber, setPhoneNumber] = useState(value);
    const [countryOptions, setCountryOptions] = useState<Array<{
        label: React.ReactNode;
        value: CountryCode;
        callingCode: string;
    }>>([]);

    useEffect(() => {
        setCountryOptions(getCountryOptions());
    }, []);

    useEffect(() => {
        if (value) {
            const extractedCountry = extractCountryFromPhone(value);
            if (extractedCountry) {
                setSelectedCountry(extractedCountry as CountryCode);
            }
            setPhoneNumber(value);
        }
    }, [value]);

    const handleCountryChange = (newCountry: CountryCode) => {
        setSelectedCountry(newCountry);
        onCountryChange?.(newCountry);
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setPhoneNumber(newValue);
        onChange?.(newValue);
    };

    const selectedCountryOption = countryOptions.find(option => option.value === selectedCountry);

    return (
        <div className={`${styles.phoneInputContainer} ${className || ''}`}>
            <Select
                value={selectedCountry}
                onChange={handleCountryChange}
                className={styles.countrySelect}
                disabled={disabled}
                options={countryOptions}
                showSearch
                filterOption={(input, option) => {
                    const label = option?.label;
                    if (React.isValidElement(label)) {
                   
                        const text = label.props.children[1];
                        return text.toLowerCase().includes(input.toLowerCase());
                    }
                    return false;
                }}
                style={{
                    width: '100%',
                    maxWidth: '100px'
                }}
            />
            <Input
                value={phoneNumber}
                onChange={handlePhoneChange}
                placeholder={placeholder}
                disabled={disabled}
                className={styles.phoneInput}
            />
        </div>
    );
};

export default PhoneInput; 