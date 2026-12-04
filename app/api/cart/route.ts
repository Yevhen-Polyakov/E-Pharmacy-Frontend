import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../api";

export async function GET(request: NextRequest) {
    try{
        const cookieHeader = request.headers.get('cookie') ?? ''
        const { data } = await api.get('/cart', {
            headers: {
                Cookie: cookieHeader
            }
        })

        return NextResponse.json(data)
    } catch(error) {
        return NextResponse.json(
            {
                error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
            },
            { status: (error as ApiError).response?.status ?? 500 }
        )
    }

}

export async function POST() {

}