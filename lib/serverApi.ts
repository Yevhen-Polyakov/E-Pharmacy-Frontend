/* eslint-disable @typescript-eslint/no-unused-vars */
import { cookies } from "next/headers"
import { api } from "@/app/api/api"
import { Products } from "@/types/type"


export const getMedicineStoresServer = async () => {
    const res = await api.get('/stores/nearest')
    return res.data
}

export const getMedicineProducts = async (query?: string, category?: string, page?: number, perPage?: number) => {
    const res = await api.get('/products',{
        params:{
            search: query,
            page,
            perPage,
            category, 
        }
    })

    return res.data
}

export const getProductByIdServer = async (id: string): Promise<Products | null> => {
    try {
        const cookieStore = await cookies()
        const res = await api.get<Products>(`/products/${id}`, {
            headers:{
                Cookie: cookieStore.toString()
            }
        })
        return res.data
    } catch (error) {
        return null
    }
}

export const getCartServer = async() => {
    const cookieStore = await cookies()
    const res = await api.get('/cart', {
        headers: {
            Cookie: cookieStore.toString()
        }
    })
    return res.data
}