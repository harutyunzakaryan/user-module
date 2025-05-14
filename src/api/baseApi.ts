import { useCallback } from 'react';
import { useTranslation } from "react-i18next";

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestOptions {
    body?: any;
    headers?: HeadersInit;
    params?: Record<string, any>;
}

function buildUrl(baseUrl: string, endpoint: string, params?: Record<string, any>) {
    let url = `${baseUrl}/${endpoint}`;
    if (params && Object.keys(params).length > 0) {
        const query = new URLSearchParams(params).toString();
        url += `?${query}`;
    }
    return url;
}

export const useApi = (
    defaultHeaders: HeadersInit = {}
) => {
    const { i18n } = useTranslation();

    const baseUrl = `${import.meta.env.VITE_API_BASE_URL}/${i18n.language}/v4`;

    const request = useCallback(
        async (method: HttpMethod, endpoint: string, options: RequestOptions = {}) => {
            const url = buildUrl(baseUrl, endpoint, options.params);

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    ...defaultHeaders,
                    ...options.headers,
                },
                body: options.body ? JSON.stringify(options.body) : undefined,
                credentials: 'include',
            });

            console.log(res, 'Response details');
            if (!res.ok) {
                const error = await res.text();
                throw new Error(error || `HTTP ${res.status}`);
            }

            return res.json();
        },
        [baseUrl, defaultHeaders]
    );

    const get = useCallback(
        (endpoint: string, params?: Record<string, any>, headers?: HeadersInit) =>
            request('GET', endpoint, { params, headers }),
        [request]
    );

    const post = useCallback(
        (endpoint: string, body?: any, params?: Record<string, any>, headers?: HeadersInit) =>
            request('POST', endpoint, { body, params, headers }),
        [request]
    );

    const put = useCallback(
        (endpoint: string, body?: any, params?: Record<string, any>, headers?: HeadersInit) =>
            request('PUT', endpoint, { body, params, headers }),
        [request]
    );

    const del = useCallback(
        (endpoint: string, body?: any, headers?: HeadersInit) =>
            request('DELETE', endpoint, { body, headers }),
        [request]
    );

    return { get, post, put, del };
};
