import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../../api";

export async function POST(request: NextRequest) {
    try{
        const cookieHeader = request.headers.get('cookie') ?? ''
        const body = await request.json()

        const { data} = await api.post('/cart/checkout', body, {
            headers: {
                Cookie: cookieHeader,
            }
        })

        return NextResponse.json(data, {status: 201})
    } catch(error) {
         return NextResponse.json(
            {
                error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
            },
            { status: (error as ApiError).response?.status ?? 500 }
         )
    }
}