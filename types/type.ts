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
    rating: string,
    createdAt: string,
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
    description: string,
}

export type Category = 'Head' |'Leg' | 'Hand' | 'Dental Care' | 'Medicine' | 'Skin Care';

export type RegisterRequest = {
    username: string;
    email: string;
    phone: string;
    password: string;
}

export type LoginRequest = {
    email: string;
    password: string;
}

export type User = {
    _id: string;
    username: string;
    email: string,
    phone: string;
    password: string;

}

export type ChecksSessionRequest = {
    success: boolean;
}

export type CartItem = {
    _id: string;
    productId: string;
    photo: string;
    name: string;
    price: string;
    suppliers: string;
    products: string;
} 

export type Cart = CartItem[] 

export type CartDocument = {
    _id: string;
    userId: string;
    items: CartItem[];
    __v: number;
};

export type CheckoutData = {
    name: string;
    email: string;
    phone: string;
    address: string;
    payment: string; 
}

export type AddToCartPayload = {
    productId: string
    products: string
}