import { ChecksSessionRequest, LoginRequest, NearestMedicine, ProductRes, RegisterRequest, ReviewsResponse, User } from "@/types/type"
import { nextServer } from "./api"

export const getMedicineStores = async () => {
    const res = await nextServer.get<NearestMedicine[]>('/stores/nearest')
    return res.data
}

export const getReviews = async() => {
    const res = await nextServer.get<ReviewsResponse[]>('/customer-reviews')
    return res.data
}

export const getProducts = async (query?: string, category?: string, page?: number, perPage?: number,)=> {
    const res = await nextServer.get<ProductRes>('/products', {
        params:{
            search: query,
            page,
            perPage,
            category,     
        }
    }) 
    return res.data
}      

export const register = async(data: RegisterRequest) => {
    const res = await nextServer.post<User>('/user/register', data)
    return res.data
}

export const login = async(data: LoginRequest)=> {
    const res = await nextServer.post<User>('/user/login', data)
    return res.data 
}

export const checkSession = async () => {
    const res = await nextServer.get<ChecksSessionRequest>('/user/refresh')
    return res.data.success
}

export const getMe = async () => {
    const {data}= await nextServer.get<User>('/user/me')
    return data
}

export const logout = async () => {
    await nextServer.post('/user/logout')
}