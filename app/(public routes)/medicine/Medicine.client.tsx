'use client'

import MedicineFilters from '@/app/components/MedicineFilters/MedicineFilters'
import css from './Medicine.module.css'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import ProductList from '@/app/components/ProductList/ProductList'
import NoProductsFound from '@/app/components/NoProductsFound/NoProductsFound'
import Loader from '@/app/components/Loader/Loader'
import ErrorMessage from '@/app/components/ErrorMessage/ErrorMessage'
import { useEffect, useState } from 'react'
import { Category } from '@/types/type'
import Pagination from '@/app/components/Pagination/Pagination'
import { getProducts } from '@/lib/clientApi'

const MedicineClient = () => {
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [perPage, setPerPage] = useState(9)

    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 1440px)')
        const updatePageSize = () => {
            setPerPage(desktop.matches ? 12 : 9)
            setCurrentPage(1)
        }
        updatePageSize()
        desktop.addEventListener('change', updatePageSize)
        return () => desktop.removeEventListener('change', updatePageSize)
    }, [])

     const categories: Category[] = [
        'Head',
        'Leg',
        'Hand',
        'Dental Care',
        'Medicine',
        'Skin Care',
    ]

    const {data, error, isError, isPending, isSuccess, isPlaceholderData, refetch} = useQuery({
        queryKey: ['product', search, category, currentPage, perPage],
        queryFn: () =>  getProducts(search, category, currentPage, perPage),
        placeholderData: keepPreviousData,
        retry: false,
    })

    const totalPages = data?.totalPages ?? 0

    return (
        <section className={css.medicine}>
            <div className="container">
            <h2 className={css.title}>Medicine </h2>

            <MedicineFilters
                categories={categories}
                onSearch={setSearch}
                onFilter={setCategory}
            />
            {!isError && (isPending || isPlaceholderData) && <Loader />}
            {isError && (
                <ErrorMessage
                    title="Products could not be loaded"
                    error={error}
                    reset={() => { void refetch() }}
                />
            )}
            {!isPending && !isPlaceholderData && !isError && data && (
                data.products.length > 0
                    ? <ProductList data={data.products}/>
                    : <NoProductsFound />
            )}

            {isSuccess && !isPlaceholderData && totalPages > 1 && (
                <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}/>
            )}

            </div>
        </section>
    )
}

export default MedicineClient