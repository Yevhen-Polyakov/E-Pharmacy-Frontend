import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../api";

export async function GET(request: NextRequest) {
    
    try {
        const searchParams = request.nextUrl.searchParams
        const cookieHeader = request.headers.get('cookie') ?? ''
        const { data } = await api.get('/products',{
            params: {
                search: searchParams.get('search') ?? '',
                page: searchParams.get('page') ?? 1,
                category: searchParams.get('category') ?? '',
                perPage: searchParams.get('perPage') ?? 12,
            },
            headers:{
                Cookie: cookieHeader
            }
        })

        return NextResponse.json(data)
        
    } catch(error){
        return NextResponse.json(
            {
                error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
            },
            { status: (error as ApiError).response?.status ?? 500 }
        )
    }
}