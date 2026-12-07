'use client'

import ListOfStores from '@/app/components/ListOfStores/ListOfStores'
import css from './MedicineStorePage.module.css'
import { useQuery } from '@tanstack/react-query'
import Loader from '@/app/components/Loader/Loader'
import ErrorMessage from '@/app/components/ErrorMessage/ErrorMessage'
import { getMedicineStores } from '@/lib/clientApi'
import MedicineTabletStore from '@/app/components/MedicineTabletStore/MedicineTabletStore'

const MedicineStoreClient = () => {

    const {data, isLoading, error, isError, refetch }= useQuery({
        queryKey: ['store'],
        queryFn: getMedicineStores,
    })

    return (
        <section className={css.medicineStore}>
            <div className="container">
            <h2 className={css.title}>Medicine store</h2>

            {isLoading && <Loader/>}
            {isError && <ErrorMessage title="Something went wrong" error={error} reset={refetch}/>}

            <div className={css.mobileStores}>
                <ListOfStores data={data ?? []} showAll/>
            </div>
            <MedicineTabletStore data={data ?? []}/>
            </div>
        </section>
    )
}

export default MedicineStoreClient