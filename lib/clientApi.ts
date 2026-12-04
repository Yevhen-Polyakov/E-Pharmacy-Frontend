import { AddToCartPayload, CartItem, CheckoutData, LoginRequest, NearestMedicine, ProductRes, Products, RegisterRequest, ReviewsResponse, User } from "@/types/type"
import { nextServer, refreshSession } from "./api"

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

export const getProductId = async(id: string)=> {
    const res = await nextServer.get<Products>(`/products/${id}`)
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
    return refreshSession()
}

export const getMe = async () => {
    const {data}= await nextServer.get<User>('/user/me')
    return data
}

export const logout = async () => {
    await nextServer.post('/user/logout')
}

export const getCart = async()=> {
    const {data} = await nextServer.get<CartItem[]>('/cart')
    return data
}

export const addProductCart = async ({productId, products}: AddToCartPayload) => {
    const {data} = await nextServer.post<CartItem[]>('/cart/addProduct', {
        productId,
        products,
    })

    return data
}

export const deleteCartProduct = async (orderProductId: string) => {
    const res = await nextServer.delete<CartItem>(`cart/${orderProductId}`)
    return res.data
    
}

export const updateCart = async (orderProductId: string, products: string)=>{
    const {data} = await nextServer.patch('/cart/update', {
        orderProductId,
        products,
    })

    return data
}

export const checkoutOrder = async(values: CheckoutData)=> {
    const {data} = await nextServer.post('/cart/checkout', values)
    return data
}
