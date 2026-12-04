import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../../api";

type Props = {
    params: Promise<{id: string}>
}
export async function GET(request: NextRequest, {params}: Props) {
    try{
        const {id} = await params

        const cookieHeader = request.headers.get('cookie') ?? ''

        const {data} = await api.get(`/products/${id}`, {
            headers: {
                Cookie: cookieHeader,
            }
        })

        return NextResponse.json(data)
    } catch(error) {
        const apiError = error as ApiError;

        return NextResponse.json(
            {
                error: apiError.response?.data?.error ?? apiError.message,
            },
            {
                status: apiError.response?.status ?? 500,
            }
        );
    }
}

