import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import MedicineStoreClient from "./MedicineStore.client"
import { getMedicineStoresServer } from "@/lib/serverApi"

const MedicineStorePage = async () => {
    const queryClient = new QueryClient()

    await queryClient.prefetchQuery({
        queryKey: ['store',],
        queryFn: () => getMedicineStoresServer()
    })

    return(
        <div >
            <HydrationBoundary state={dehydrate(queryClient)}>
                 <MedicineStoreClient/>
            </HydrationBoundary>
           
        </div>
    )
}

export default MedicineStorePage