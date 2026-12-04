import { NextRequest, NextResponse,  } from "next/server";
import { api } from "../../api";
import axios from "axios";

export async function DELETE(request:NextRequest, {params} : {params: Promise<{orderProductId: string}>}) {
    try{
        const {orderProductId} = await params

        const { data } = await api.delete(`/cart/${orderProductId}`, {
            headers: {
                Cookie: request.headers.get('cookie') ?? ''
            }
        })

        return NextResponse.json(data)

    }catch (error){
        if(axios.isAxiosError(error)){
            return NextResponse.json(
                error.response?.data ?? {message: 'Delete failed'},
                {status: error.response?.status ?? 500}
            )
        }
        return NextResponse.json(
            {message: 'Internal server error'},
            {status: 500}
        )
    }
}