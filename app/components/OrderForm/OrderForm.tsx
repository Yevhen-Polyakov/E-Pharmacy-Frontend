'use client'

import { ErrorMessage, Field, Form, Formik } from 'formik'
import css from './OrderForm.module.css'
import { useId } from 'react'
import Button from '../Button/Button'
import { CartItem} from '@/types/type'
import * as Yup from 'yup'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { checkoutOrder } from '@/lib/clientApi'
import toast from 'react-hot-toast'

const checkoutValidationSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, 'Name must contain at least 2 characters')
        .max(100, 'Name i to long')
        .required('Name is required'),

    email: Yup.string() 
        .trim()
        .email('Invalid email address')
        .required('Email is required'),
        
    phone: Yup.string()
        .trim()
        .matches(/^\+?[0-9\s()-]{7,20}$/, 'Invalid phone number')
        .required('Phone id required'),
        
    address: Yup.string()
        .trim()
        .min(5, 'Address must contain at least 5 characters')
        .max(200, 'Address is too long')
        .required('Address, is required'),
    
    payment: Yup.string()
        .oneOf(
            ['Cash On Delivery', 'Bank'],
            'Select a payment method'
        )
        .required('Payment method is required')    
})

type Props = {
    cart: CartItem[];
}

type OrderFormValues = {
    name: string;
    email:  string;
    phone: string;
    address: string;
    payment: string;
}

const initialValues: OrderFormValues = {
    name: '',
    email: '',
    phone: '',
    address: '',
    payment: 'Cash On Delivery',
} 

const OrderForm = ({cart}: Props)=> {
    const fieldId = useId()

    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: checkoutOrder,

        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey: ['cart']})
            toast.success('Order placed successfully!')
        },

        onError: ()=> {
            toast.error('Failed to place order!')
        }
    })

    const amount = cart.reduce((acc, item)=> {
        return acc + Number(item.price) * Number(item.products)
    }, 0)

    return(
       <section className={css.orderWrap}>

        <Formik 
            initialValues={initialValues} 
            validationSchema={checkoutValidationSchema}
            onSubmit={(values)=> mutation.mutate(values)} 
            >
            <Form>
                <div className={`${css.textFormWrap} ${css.marginBottom}`}>
                    <h3 className={css.titleForm}>Enter shipping info </h3>
                    <p className={css.text}>Enter your delivery address where you get the product. You can also send any other location where you send the products.</p>
                </div>

                <fieldset className={css.fieldset}>
                    <div className={css.field}>
                        <label className={css.label} htmlFor={`${fieldId}-username`}>Name</label>

                        <Field 
                            className={css.input} 
                            type='text' 
                            name='name' 
                            id={`${fieldId}-username`}
                            placeholder='Enter text'/>

                        <ErrorMessage name='name' component='span' className={css.error}/>
                    </div>

                    <div className={css.field}>
                        <label className={css.label} htmlFor={`${fieldId}-email`}>Email</label>

                        <Field 
                            className={css.input} 
                            type='email' 
                            name='email' 
                            id={`${fieldId}-email`}
                            placeholder='Enter text'/>

                        <ErrorMessage name='email' component='span' className={css.error}/>
                    </div>

                    <div className={css.field}>
                        <label className={css.label} htmlFor={`${fieldId}-phone`}>Phone</label>

                        <Field 
                            className={css.input} 
                            type='tel' 
                            name='phone' 
                            id={`${fieldId}-phone`}
                            placeholder='Enter text'/>

                        <ErrorMessage name='phone' component='span' className={css.error}/>
                    </div>

                    <div className={css.field}>
                        <label className={css.label} htmlFor={`${fieldId}-address`}>Address</label>

                        <Field 
                            className={css.input} 
                            type='text' 
                            name='address' 
                            id={`${fieldId}-address`}
                            placeholder='Enter text'/>

                        <ErrorMessage name='address' component='span' className={css.error}/>
                    </div>
                </fieldset>

                <div className={css.textFormWrap}>
                    <h3 className={css.titleForm}>Payment method</h3>
                    <p className={css.text}>You can pay us in a multiple way in our payment gateway system.</p>
                </div>

                <fieldset className={`${css.fieldset} ${css.checked}`}>

                    <label className={css.checkLabel}>
                        <Field type='radio' name='payment' value='Cash On Delivery'/>
                        Cash On Delivery
                    </label>

                    <label className={css.checkLabel}>
                        <Field type='radio' name='payment' value='Bank'/>
                        Bank
                    </label>

                    <ErrorMessage name='payment' component='span' className={css.error}/>

                </fieldset>

                <div className={css.textFormWrap}>
                    <h3 className={css.titleForm}>Order details </h3>
                    <p className={css.text}>Shipping and additionnal costs are calculated based on values you have entered.</p>
                </div>

                <div className={css.totalInfo}>
                    <div className={css.totalWrap}>
                        <span>Total:</span>
                        <span>₴ {amount.toFixed(2)}</span>
                    </div>

                    <Button 
                        variant='placeOrder' 
                        type='submit'
                        disabled={mutation.isPending}>
                            {mutation.isPending ?  'loading...' : 'Place order'}
                    </Button>
                    
                </div>
            </Form>
        </Formik>
        
       </section> 
    )
} 

export default OrderForm