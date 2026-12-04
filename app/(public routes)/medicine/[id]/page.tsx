import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import ProductDetailsClient from "./ProductDetails.client"

import { getProductByIdServer } from "@/lib/serverApi"

type Props = {
    params: Promise<{id: string}>
}

const ProductDetails = async ({params}: Props) => {
    const {id} = await params
    const queryClient = new QueryClient()

    await queryClient.query({
        queryKey: ['product', id],
        queryFn: () => getProductByIdServer(id)
    }).catch(()=> {})

    return(
    <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductDetailsClient id={id}/>

    </HydrationBoundary>        
    )
}

export default ProductDetails