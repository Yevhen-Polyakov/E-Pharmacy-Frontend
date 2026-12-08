import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { api } from "../../api";
import axios from "axios";
import { parseSetCookie } from "cookie";

export async function GET(request: NextRequest){
    try {
        const cookieStore = await cookies()

        const accessToken = cookieStore.get('accessToken')?.value
        const refreshToken = cookieStore.get('refreshToken')?.value

        if(accessToken && request.nextUrl.searchParams.get('force') !== '1'){
            return NextResponse.json({success: true})
        }

        if(refreshToken){
            try {
                const cookieHeader = request.headers.get('cookie') || ''
                const apiRes = await api.post('/user/refresh', null, {
                    headers:{
                        Cookie: cookieHeader
                    }
                })

                const setCookie = apiRes.headers['set-cookie']
                const refreshedCookies = (setCookie ?? []).map((cookie) => parseSetCookie(cookie))
                if (!['accessToken', 'refreshToken', 'sessionId'].every(
                    (name) => refreshedCookies.some((cookie) => cookie.name === name && cookie.value)
                )) {
                    console.error('Session refresh did not return all session cookies');
                    return NextResponse.json({success: false, error: 'Session refresh failed'}, {status: 502})
                }
                for (const cookie of refreshedCookies) {
                    if (cookie.value) {
                        cookieStore.set(cookie.name, cookie.value, cookie)
                    }
                }
                return NextResponse.json({success: true})
            } catch (error) {
                console.error('Refresh error:', axios.isAxiosError(error)
                    ? `HTTP ${error.response?.status ?? 'unavailable'}`
                    : error instanceof Error ? error.message : 'Unknown error');
                const status = axios.isAxiosError(error) && error.response?.status === 401 ? 401 : 502
                return NextResponse.json({success: false, error: 'Session refresh failed'}, {status})
            }
        }

        return NextResponse.json({success: false})
    } catch (error) {
        console.error('Refresh route error:', error);
        return NextResponse.json({success: false, error: 'Session refresh failed'}, {status: 500})
    }
}