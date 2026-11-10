import { NearestMedicine, ProductRes, ReviewsResponse } from "@/types/type"
import axios from "axios"

axios.defaults.baseURL = process.env.NEXT_PUBLIC_BASE_URL

export const getMedicineStores = async () => {
    const res = await axios.get<NearestMedicine[]>('/api/stores/nearest')
    return res.data
}

export const getReviews = async() => {
    const res = await axios.get<ReviewsResponse[]>('/api/customer-reviews')
    return res.data
}

export const getProducts = async (query?: string, category?: string, page?: number, perPage?: number,)=> {
    const res = await axios.get<ProductRes>('/api/products', {
        params:{
            search: query,
            page,
            perPage,
            category,
             
        }
    }) 
    return res.data
}      

