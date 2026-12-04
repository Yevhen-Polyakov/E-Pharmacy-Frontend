import axios, { InternalAxiosRequestConfig } from "axios"
import { ChecksSessionRequest } from "@/types/type"

export const nextServer = axios.create({
    baseURL: '/api',
    withCredentials: true,
})

let refreshPromise: Promise<boolean> | null = null
let refreshIsForced = false

export const refreshSession = async (force = false): Promise<boolean> => {
    while (refreshPromise) {
        if (!force || refreshIsForced) return refreshPromise
        await refreshPromise
    }

    refreshIsForced = force
    refreshPromise = axios.get<ChecksSessionRequest>('/api/user/refresh', {
        withCredentials: true,
        params: force ? { force: '1' } : undefined,
    }).then((response) => response.data.success).finally(() => {
        refreshPromise = null
        refreshIsForced = false
    })
    return refreshPromise
}

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

nextServer.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (!axios.isAxiosError(error) || !error.config) {
            return Promise.reject(error);
        }
        const originalRequest: RetryConfig = error.config;
        const isAuthRequest = ['/user/login', '/user/register', '/user/refresh'].some(
            (path) => originalRequest.url?.split('?')[0] === path
        );

        if (error.response?.status === 401 && !originalRequest._retry && !isAuthRequest) {
            originalRequest._retry = true;

            try {
                if (await refreshSession(true)) {
                    return nextServer(originalRequest);
                }
            } catch (refreshError) {
                console.error('Token refresh failed:', refreshError);
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

