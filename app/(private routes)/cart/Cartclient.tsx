'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import css from './Cart.module.css'
import { deleteCartProduct, getCart, updateCart } from '@/lib/clientApi'
import Loader from '@/app/components/Loader/Loader'
import ErrorMessage from '@/app/components/ErrorMessage/ErrorMessage'
import EmptyCart from '@/app/components/EmptyCart/EmptyCart'
import Image from 'next/image'
import Button from '@/app/components/Button/Button'
import Icon from '@/app/components/Icon/Icon'
import OrderForm from '@/app/components/OrderForm/OrderForm'
import toast from 'react-hot-toast'
import axios from 'axios'
import { CartItem } from '@/types/type'

const CartClientPage = ()=> {
    const{data, isLoading, isError, error, refetch}= useQuery({
        queryKey: ['cart'],
        queryFn: getCart,
    })

    const cart = data ?? []

    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: (id: string)=> deleteCartProduct(id),

        onSuccess: ()=> {
            queryClient.invalidateQueries({
                queryKey: ['cart']
            })
        },

        onError:(error)=> {
            const message = axios.isAxiosError(error) 
            ? error.response?.data?.message
            : undefined

            toast.error(message || 'Failed to remove from cart!')
        }
    })

    const updateMutation = useMutation({
        mutationFn: ({orderProductId, products,
        } : {
            orderProductId:string,
            products:string
        })=> updateCart(orderProductId, products),

        onSuccess: ()=> {
            queryClient.invalidateQueries({
                queryKey:['cart']
            })
        },

        onError: ()=> {
            toast.error('Failed to update quantity!')
        }
    })

    const incrementQuantity =  (product: CartItem)=> {
        updateMutation.mutate({
            orderProductId: product._id,
            products: String(Number(product.products) + 1)
        })
    }

    const decrementQuantity = (product: CartItem)=> {
        const quantity = Number(product.products)

        if(quantity <= 1) return

        updateMutation.mutate({
            orderProductId: product._id,
            products: String(quantity - 1)
        })
    }

    const deleteProductCart = (id: string) => {
        mutation.mutate(id)        
    }

    return(
        <section className={css.cartWrap}>
            <div className="container">
            <h2 className={css.title}>Cart</h2>

            {isLoading && <Loader/>}
            {isError && <ErrorMessage title="Something went wrong" error={error} reset={refetch}/>}

            {!isLoading && !isError && (
                cart.length === 0 ? (
                    <EmptyCart/>
            ) : (
                <div className={css.cartContainer}>
                <OrderForm cart={cart}/>
                <ul className={css.list}>
                {cart.map((product)=> (
                    <li 
                        className={css.item}
                        key={product._id}>
                        <div className={css.cartProductWrap}>
                            <Image 
                                className={css.img}
                                src={product.photo}
                                alt={product.name}
                                width={120}
                                height={120}
                                loading='eager' 
                                />

                                <div className={css.textWrap}>

                                    <div className={css.headerTextWrap}>

                                        <div className={css.titleWrap}>
                                            <h3 className={css.name}>{product.name}</h3>
                                            <p className={css.suppliers}>{product.suppliers}</p>
                                        </div>
                                    
                                        <p className={css.price}> ₴ {product.price}</p>
                                    </div>

                                    <div className={css.countWrap}>
                                        <div className={css.counter}>
                                            
                                                <Button 
                                                    onClick={()=> incrementQuantity(product)}
                                                    type='button'
                                                    variant='countBtn'>
                                                    <Icon variant='plus'/>
                                                </Button>

                                            <span>{product.products}</span>
                                            
                                                <Button 
                                                    onClick={()=> decrementQuantity(product)}
                                                    type='button'
                                                    variant='countBtn'>
                                                    <Icon variant='minus'/>
                                                </Button>
                                           
                                        </div>

                                        <Button
                                            onClick={()=> deleteProductCart(product._id)} 
                                            type='button'
                                            variant='delete'>
                                                Remove
                                        </Button>
                                    </div>

                                </div>

                        </div>
                    </li>
                ))}
                
            </ul>
            </div>
            )
        )}
            

            </div>
        </section>
    )
}

export default CartClientPage