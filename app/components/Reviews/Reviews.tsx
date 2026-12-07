'use client'

import { useQuery } from '@tanstack/react-query'
import css from './Reviews.module.css'

import Image from 'next/image'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import { getReviews } from '@/lib/clientApi'

const Reviews = () => {
    const {data, error, isLoading, isError, refetch}= useQuery({
        queryKey: ['reviews'],
        queryFn: getReviews
    })
   
    return (
        <section className={css.reviews}>
            <div className="container">
            <div className={css.textWrap}>
                <h2 className={css.title}>Reviews</h2>
                <p className={css.text}>Search for Medicine, Filter by your location</p>
            </div>

            {isLoading && <Loader />}
            {isError && (
                <ErrorMessage
                    title="Reviews could not be loaded"
                    error={error}
                    reset={() => { void refetch() }}
                />
            )}

            <ul className={css.list}>
            {data?.map((reviews)=> (

                <li key={reviews._id} className={css.item}>
                    <Image 
                        className={css.img}
                        src={reviews.avatar}
                        alt={reviews.name}
                        width={64}
                        height={64}
                        />

                     <p className={css.name}>{reviews.name}</p>
                     <p className={css.textReviews}>{reviews.testimonial}</p>   
                </li>
            ))}
                

            </ul>
            </div>
        </section>
    )
}

export default Reviews