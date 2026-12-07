'use client'

import { useQuery } from '@tanstack/react-query'
import ListOfStores from '../ListOfStores/ListOfStores'
import css from './MedicineStores.module.css'

import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import { getMedicineStores } from '@/lib/clientApi'

const MedicineStores = () => {

    const {data, error, isError, isLoading, refetch}= useQuery({
       queryKey:['nearest'],
       queryFn: getMedicineStores 
    });
   
    return(
        <section className={css.medicineStores}>
            <div className="container">
            <div className={css.textWrap}>
                <h2 className={css.title}>Your Nearest Medicine Store</h2>
                <p className={css.text}>Search for Medicine, Filter by your location</p>
            </div>

            {isLoading && <Loader />}
            {isError && (
                <ErrorMessage
                    title="Pharmacies could not be loaded"
                    error={error}
                    reset={() => { void refetch() }}
                />
            )}
            {!isLoading && !isError && <ListOfStores data={data ?? []}/>}
            </div>
        </section>
    )
}

export default MedicineStores