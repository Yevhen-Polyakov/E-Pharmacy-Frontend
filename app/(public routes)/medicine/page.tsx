import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import MedicineClient from "./Medicine.client"
import { getMedicineProducts } from "@/lib/serverApi"

const MedicinePage = async() => {
    const queryClient = new QueryClient()

    await queryClient.prefetchQuery({
        queryKey: ['products'],
        queryFn: () => getMedicineProducts()
    })

    return (
        <>
            <HydrationBoundary state={dehydrate(queryClient)}>
                <MedicineClient/>
            </HydrationBoundary>
            
        </>
    )
}

export default MedicinePage