'use client'

import { Products } from '@/types/type'
import css from './ProductItem.module.css'
import Image from 'next/image'
import Button from '../Button/Button'
import Link from 'next/link'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addProductCart } from '@/lib/clientApi'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { useAuthstore } from '@/lib/store/authStore'
import useModalStore from '@/lib/store/modalStore'


type Props = {
    product: Products,
}
const ProductItem = ({product}: Props)=> {
    const isAuthenticated = useAuthstore((state)=> state.isAuthenticated)
    const openModal = useModalStore((state)=> state.openModal)
    const router = useRouter()

    const queryClient = useQueryClient() 

    const mutation = useMutation({
        mutationFn: addProductCart,

        onSuccess: ()=> {
         queryClient.invalidateQueries({
            queryKey: ['cart']
        })
        
        toast.success('Product added to cart!')
        router.push('/cart')
       },

        onError: () => {
            toast.error('Failed to add product to cart!')
        }
    })

    const handleCardClick = () => {
        if(!isAuthenticated){
            openModal('login')
            return
        }

        mutation.mutate({ productId: product._id, products: '1' })
    }

    return (
        <li className={css.productItem} >
            <Image 
                onClick={()=> router.push(`/medicine/${product._id}`)}
                style={{cursor:'pointer'}}
                className={css.img}
                src={product.photo} 
                alt={product.name}
                width={335}
                height={300}
                unoptimized
                loading='eager'/>

            <div className={css.cardInfo}>
                <div className={css.nameWrap}>
                    <div className={css.titleWrap}>
                        <h3 className={css.name}>{product.name}</h3>
                        <span className={css.suppliers}>{product.suppliers}</span>
                    </div>
                        <span className={css.price}>₴ {product.price}</span>
                </div>

                <div className={css.footerCard}>
                    <Button variant='addCard' onClick={handleCardClick}>Add to cart</Button>
                    <Link className={css.link} href={`/medicine/${product._id}`}>Details</Link>
                </div>
                
               
            </div>    
                
        </li>
    )
}

export default ProductItem