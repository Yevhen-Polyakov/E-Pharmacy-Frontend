
import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { parseSetCookie } from 'cookie';
import { api } from './app/api/api';

const privateRoutes = ['/cart'];
const authRoutes = ['/login', '/register'];

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    let accessToken = request.cookies.get('accessToken')?.value;
    const refreshToken = request.cookies.get('refreshToken')?.value;

    const refreshedCookies: (ReturnType<typeof parseSetCookie> & { value: string })[] = [];

    const isAuthRoute = authRoutes.some(route =>
        pathname.startsWith(route)
    );

    const isPrivateRoute = privateRoutes.some(route =>
        pathname.startsWith(route)
    );

    if (!accessToken && refreshToken) {
        try {
            const { headers } = await api.post('/user/refresh', null, {
                headers: {
                    Cookie: request.headers.get('cookie') ?? '',
                },
            });

            const setCookie = headers['set-cookie'] ?? [];

            for (const cookieStr of setCookie) {
                const parsed = parseSetCookie(cookieStr);

                if (parsed.value) {
                    refreshedCookies.push({
                        ...parsed,
                        value: parsed.value,
                    });
                }
            }

            const requiredCookies = [
                'accessToken',
                'refreshToken',
                'sessionId',
            ];

            const hasAllCookies = requiredCookies.every(name =>
                refreshedCookies.some(cookie => cookie.name === name)
            );

            if (!hasAllCookies) {
                throw new Error('Session refresh did not return all session cookies');
            }

            for (const cookie of refreshedCookies) {
                request.cookies.set(cookie.name, cookie.value);
            }

            accessToken = request.cookies.get('accessToken')?.value;

        } catch (error) {
            if (
                axios.isAxiosError(error) &&
                error.response?.status === 401
            ) {
                return NextResponse.redirect(
                    new URL('/register', request.url)
                );
            }

            console.error(
                'Session refresh failed in proxy:',
                axios.isAxiosError(error)
                    ? `HTTP ${error.response?.status ?? 'unavailable'}`
                    : error instanceof Error
                        ? error.message
                        : 'Unknown error'
            );

            return new NextResponse('Unable to refresh session', {
                status: 502,
            });
        }
    }

    const isAuthenticated = Boolean(accessToken);

    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    if (isPrivateRoute && !isAuthenticated) {
        return NextResponse.redirect(new URL('/register', request.url));
    }

    // Передаём обновлённые cookies следующему обработчику
    const requestHeaders = new Headers(request.headers);

    if (refreshedCookies.length > 0) {
        requestHeaders.set(
            'Cookie',
            request.cookies.toString()
        );
    }

    const response = NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });

    // Сохраняем обновлённые cookies в браузере
    for (const cookie of refreshedCookies) {
        response.cookies.set(cookie.name, cookie.value, cookie);
    }

    return response;
}

export const config = {
    matcher: ['/cart/:path*'],
};
