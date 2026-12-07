'use client'

import NoProductsFound from '@/app/components/NoProductsFound/NoProductsFound'
import css from './ProductId.module.css'
import { addProductCart, getProductId, getReviews } from "@/lib/clientApi"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import Image from 'next/image'
import Button from '@/app/components/Button/Button'
import { useState } from 'react'
import { ReviewsResponse } from '@/types/type'
import { formatDistanceToNow } from 'date-fns'
import { enUS } from 'date-fns/locale'
import Icon from '@/app/components/Icon/Icon'
import useModalStore from '@/lib/store/modalStore'
import { useAuthstore } from '@/lib/store/authStore'
import toast from 'react-hot-toast'
import axios from 'axios'


type Props = {
    id: string
}

const ProductDetailsClient = ({id}:Props) => {
    const [quantity, setQuantity]= useState(1)
    const [isActive, setIsActive]= useState<'description' | 'reviews'>('description')
    const openModal = useModalStore((state)=> state.openModal)
    const isAuthenticated  = useAuthstore((state)=> state.isAuthenticated)
    const queryClient = useQueryClient()

    const increment = () => {
        console.log('plus')
        setQuantity(prev => prev + 1)
    }

    const decrement = ()=> {
        console.log('minus')
        setQuantity(prev => Math.max(1, prev -1))
    }


    const {data: product, isLoading, error } = useQuery({
        queryKey: ['product', id],
        queryFn: () => getProductId(id),
        refetchOnMount: false,
    })

    const{data: reviews,} = useQuery<ReviewsResponse[]>({
        queryKey: ['reviews'],
        queryFn: getReviews,
    })

      const mutation = useMutation({
        mutationFn: addProductCart,
        onSuccess:()=> {
            return queryClient.invalidateQueries({
                queryKey:['cart']
            })
        }
    })

    const handleAddToCart = async(productId: string) => {
         if (!isAuthenticated){
            openModal('login')
            return 
                
        }
        try{
           
           await mutation.mutateAsync({productId, products: String(quantity)})
            toast.success('product added')

        }catch(addError){
            console.error('Add to cart error:', addError)
            const message = axios.isAxiosError<{ error?: string }>(addError)
                ? addError.response?.data?.error ?? 'Failed to add product'
                : 'Failed to add product'
            toast.error(message)
        }
    }
       
    if (isLoading) {
        return <section className={css.wrap}>
            <div className="container">
            Loading product...
            </div>
        </section>
    }

    if (error) {
        console.error('Product fetch error:', error);
        return <section className={css.wrap}>
            <div className="container">
            <NoProductsFound/>
            </div>
        </section>
    }

    return(
        <section className={css.wrap}>
            <div className="container">
            {!product ? <NoProductsFound/> :

            <div className={css.productCard}>

                <div className={css.productContainer}>
                    <Image 
                        className={css.img}
                        src={product.photo}
                        alt={product.name}
                        width={335}
                        height={337} 
                        loading="eager"/>

                <div className={css.info}>
                    <div className={css.textWrap}>
                        <div className={css.infoCard}>
                            <h3 className={css.name}>{product.name}</h3>
                            <span className={css.suppliers}>{product.suppliers}</span>
                        </div>
                        <span className={css.price}>₴ {product.price}</span>
                    </div>

                    <div className={css.countCard}>
                        <div className={css.countWrap}>
                           <Button 
                                variant='countBtn'
                                onClick={increment}>
                                <Icon variant='plus'/>
                           </Button>

                            <span className={css.count}>{quantity}</span>

                            <Button 
                                variant='countBtn'
                                onClick={decrement}
                                disabled={quantity === 1}>
                                <Icon variant='minus'/>
                            </Button>
                            
                        </div>

                        <Button onClick={()=> handleAddToCart(product._id)} variant="addCardDetails">Add to cart</Button>
                    </div>

                </div>
                </div>

                <div className={css.description}>
                    <div className={css. buttonWrap}>
                        <Button variant={isActive === 'description' ? 'activeDetailsTab' : 'detailsTab'} onClick={()=> setIsActive('description')}>Description</Button>
                    
                        <Button variant={isActive === 'reviews' ? 'activeDetailsTab' : 'detailsTab'} onClick={()=> setIsActive('reviews')}>Reviews</Button>
    
                    </div>

                    {isActive === 'description' && (
                        <div className={css.descriptionParts}>
                            {product.description
                                .split(/(?=Medicinal\s+Uses:|Anti-Diabetic\s+Effects:|Heart\s+Health:|Anti-Cancer\s+Properties:|Immune\s+Support:|Digestive\s+Aid:)/)
                                .map(part => part.trim())
                                .filter(Boolean)
                                .map((part, index) => {
                            const [title, ...text] = part.split(/(?<=:)/)

                            return (
                                <p className={css.descriptionText} key={index}>
                                    <span className={css.descriptionTitle}>{title}</span>
                                    <span className={css.descriptionContent}>{text.join('')}</span>
                                </p>
                            )
                    })}
                        </div>  
                    )}

                    {isActive === 'reviews' && (
                       <ul className={css.list}>
                        {(reviews?? []).map((commentary)=> (
                            <li className={css.item} key={commentary._id}>
                                <div className={css.headerItem}>
                                    <Image
                                        className={css.imgRating} 
                                        src={commentary.avatar}
                                        alt={commentary.name}
                                        width={44}
                                        height={44}
                                        loading='eager'/>

                                        <div className={css.nameWrap}>
                                            <span className={css.name}>{commentary.name}</span>
                                            <span className={css.days}>
                                                {formatDistanceToNow(new Date(commentary.createdAt),{
                                                    addSuffix: true,
                                                    locale: enUS,
                                                    })}</span>
                                        </div>

                                        <div className={css.rating}>
                                            <span className={css.mobileStars} aria-hidden="true">
                                                <Icon variant='star'/>

                                            </span>
                                            <span className={css.stars} aria-hidden="true">
                                                {Array.from({ length: 5 }, (_, index) => (
                                                    <Icon key={index} variant={index < Number(commentary.rating) ? 'star' : 'transparent'}/>
                                                ))}
                                            </span>
                                            <span>{commentary.rating}</span>
                                        </div>
                                </div>
                                
                                <div>
                                    <p className={css.comment}>{commentary.testimonial.slice(0, 120)}</p>

                                </div>
                                
                            </li>
                        ))}

                       </ul>
                    )}
                    
                </div>
            </div>
         }
            </div>
        </section>

    )
}

export default ProductDetailsClient