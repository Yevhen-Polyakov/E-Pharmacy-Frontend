import { api } from "../../api";
import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try{
        const body = await request.json()

        const cookieHeader = request.headers.get('cookie') ?? ''

        const {data} = await api.post('/cart/addProduct', body, {
            headers: {
                Cookie: cookieHeader,
            }
        })

        return NextResponse.json(data)

    } catch(error) {
        if (axios.isAxiosError<{ error?: string; message?: string }>(error)) {
            return NextResponse.json(
                {
                    error: error.response?.data?.error ?? error.response?.data?.message ?? error.message,
                },
                {
                    status: error.response?.status ?? 500,
                },
            );
        }

        console.error('Add to cart route error:', error);
        return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
    }

} 