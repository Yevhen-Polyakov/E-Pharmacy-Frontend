import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../../api";

export async function PATCH(request:NextRequest) {
    try{
        const body = await request.json()

        const{data} = await api.patch('/cart/update', body, {
            headers: {
                Cookie: request.headers.get('cookie') ?? ''
            }
        })

        return NextResponse.json(data)
    }catch (error) {
        return NextResponse.json(
                    
            {
                error: (error as ApiError).response?.data?.error ?? (error as ApiError).message,
            },
            { 
                status: (error as ApiError).response?.status ?? 500 
            }
        )
    }
}