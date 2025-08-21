/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../store/hooks';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestOptions<ReqBody = unknown> {
    body?: ReqBody;
    headers?: HeadersInit;
    params?: Record<string, string | number | boolean>;
}

function buildUrl(
    baseUrl: string,
    endpoint: string,
    params?: Record<string, string | number | boolean>,
) {
    let url = `${baseUrl}/${endpoint}`;
    if (params && Object.keys(params).length > 0) {
        const query = new URLSearchParams(
            Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
                acc[key] = String(value);
                return acc;
            }, {}),
        ).toString();
        url += `?${query}`;
    }
    return url;
}

export const useApi = (defaultHeaders: HeadersInit = {}) => {
    const { i18n } = useTranslation();
    const { token } = useAppSelector(state => state.auth);

    const baseUrl = `${import.meta.env.VITE_API_BASE_URL}${i18n.language}/v4`;

    const request = useCallback(
        async <ResBody = unknown, ReqBody = unknown>(
            method: HttpMethod,
            endpoint: string,
            options: RequestOptions<ReqBody> = {},
        ): Promise<ResBody> => {
            const url = buildUrl(baseUrl, endpoint, options.params);

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    ...defaultHeaders,
                    ...options.headers,
                    xapiversion: '5',
                    ...(token ? { ReactAuthToken: `${token}` } : {}),
                },
                body: options.body ? JSON.stringify(options.body) : undefined,
                credentials: 'include',
            });

            if (!res.ok) {
                const error = await res.text();
                throw new Error(error || `HTTP ${res.status}`);
            }

            const contentType = res.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return res.json() as Promise<ResBody>;
            }

            return (method === 'DELETE' ? null : {}) as ResBody;
        },
        [baseUrl, defaultHeaders, token],
    );

    const get = useCallback(
        <ResBody = unknown>(
            endpoint: string,
            params?: Record<string, string | number | boolean>,
            headers?: HeadersInit,
        ): Promise<ResBody> => request<ResBody>('GET', endpoint, { params, headers }),
        [request],
    );

    const getWithHeaders = useCallback(
        async <ResBody = unknown>(
            endpoint: string,
            params?: Record<string, string | number | boolean>,
            headers?: HeadersInit,
        ): Promise<{ data: ResBody; headers: Headers }> => {
            const url = buildUrl(baseUrl, endpoint, params);

            const res = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...defaultHeaders,
                    ...headers,
                    ...(token ? { ReactAuthToken: `${token}` } : {}),
                },
                credentials: 'include',
            });

            if (!res.ok) {
                const error = await res.text();
                throw new Error(error || `HTTP ${res.status}`);
            }

            const contentType = res.headers.get('content-type');
            let data: ResBody;
            if (contentType && contentType.includes('application/json')) {
                data = (await res.json()) as ResBody;
            } else {
                data = {} as ResBody;
            }

            return { data, headers: res.headers };
        },
        [baseUrl, defaultHeaders, token],
    );

    const post = useCallback(
        <ResBody = unknown, ReqBody = unknown>(
            endpoint: string,
            body?: ReqBody,
            params?: Record<string, string | number | boolean>,
            headers?: HeadersInit,
        ): Promise<ResBody> =>
            request<ResBody, ReqBody>('POST', endpoint, { body, params, headers }),
        [request],
    );

    const put = useCallback(
        <ResBody = unknown, ReqBody = unknown>(
            endpoint: string,
            body?: ReqBody,
            params?: Record<string, string | number | boolean>,
            headers?: HeadersInit,
        ): Promise<ResBody> =>
            request<ResBody, ReqBody>('PUT', endpoint, { body, params, headers }),
        [request],
    );

    const del = useCallback(
        <ResBody = unknown, ReqBody = unknown>(
            endpoint: string,
            body?: ReqBody,
            headers?: HeadersInit,
        ): Promise<ResBody> => request<ResBody, ReqBody>('DELETE', endpoint, { body, headers }),
        [request],
    );

    return { get, getWithHeaders, post, put, del };
};
