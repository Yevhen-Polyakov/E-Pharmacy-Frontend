export type NearestMedicine = {
    _id: string,
    name: string,
    address: string,
    city: string,
    phone: string,
    rating: number,
    status: string,
}

export type ReviewsResponse = {
    _id: string,
    name: string,
    avatar: string,
    testimonial: string,
}

export type ProductRes = {
    products: Products[],
    page: number,
    perPage: number,
    totalItem: number,
    totalPages: number,
} 

export type Products = {
    _id: string,
    name: string,
    photo: string,
    suppliers: string,
    stock: string,
    price: string,
    category: Category,
}

export type Category = 'Head' |'Leg' | 'Hand' | 'Dental Care' | 'Medicine' | 'Skin Care';

