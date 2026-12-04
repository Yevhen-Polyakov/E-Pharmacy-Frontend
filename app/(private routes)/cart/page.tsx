import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import CartClientPage from "./Cartclient"
import { getCartServer } from "@/lib/serverApi"

const CartPage = async ()=> {
    const queryClient = new QueryClient()

    await queryClient.query({
        queryKey: ['cart'],
        queryFn: getCartServer,
    }).catch(()=> {})

    return(
        <div>
            <HydrationBoundary state={dehydrate(queryClient)}>
                <CartClientPage/>
            </HydrationBoundary>
            
            
        </div>
    )
}

export default CartPage