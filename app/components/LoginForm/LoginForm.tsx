'use client'

import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik"
import css from '../RegisterForm/RegisterForm.module.css'
import Button from "../Button/Button"
import Link from "next/link"
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query"

import toast from "react-hot-toast"
import axios from "axios"
import { useAuthstore } from "@/lib/store/authStore"
import { login } from "@/lib/clientApi"
import useModalStore from "@/lib/store/modalStore"

const LoginSchemaForm = Yup.object().shape({
    email: Yup.string()
        .required('Email is required')
        .email("Invalid email format")
        .trim(),
    password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/,
            'Password must contain uppercase, lowercase, number and special character'),     
})

type LoginFormValues = {
    email: string;
    password: string;
}

const initialValues: LoginFormValues = {
    email: '',
    password: '',
}

type Props = {
    redirectTo?: string;
    onSuccess?: ()=> void;
    isModal?:boolean;
}

const LoginForm = ({redirectTo = '/', onSuccess, isModal = false}:Props)=> {
    const openModal = useModalStore((state)=> state.openModal)
    const router = useRouter()
    const setUser =useAuthstore((state)=> state.setUser)

    const mutation = useMutation({
        mutationFn: login
    })

   const handleSubmit = async(
    values: LoginFormValues,
    actions: FormikHelpers<LoginFormValues>) => {
        try{
            const res = await mutation.mutateAsync(values)

            setUser(res)
            toast.success('You are successfully logged in')
            actions.resetForm()
            onSuccess?.()
            router.push(redirectTo)
        } catch(error){
            const message = axios.isAxiosError(error) 
                ? error.response?.data?.error ?? error.response?.data?.message ?? 'Login failed' 
                : 'Something went wrong'
            toast.error(message)
        }
   }

    return (
        <Formik 
            initialValues={initialValues} 
            validationSchema={LoginSchemaForm}
            onSubmit={handleSubmit}>
            <Form>
                <div className={`${css.formWrap} ${isModal ? css.modalFormWrap : ''}`}>
                    <Field className={css.input} type='email' name='email' placeholder='Email address'/>
                    <ErrorMessage name='email' component='span' className={css.error}/>

                    <Field className={css.input} type='password' name='password' placeholder='Password'/> 
                    <ErrorMessage name='password' component='span' className={css.error}/>
                </div>

                <Button
                    type='submit' 
                    variant='form'
                    disabled={mutation.isPending}>
                       {mutation.isPending ? 'Logging...' : 'Log in'} 
                </Button>

                {isModal ? (
                    <Button
                        type='button'
                        variant='modalForm'
                        onClick={()=> openModal('register')}>
                        Don&#39;t have an account?
                    </Button>) : (

                    <Link className={css.link} href='/register'>Don&#39;t have an account?</Link>
                    )}

            </Form>
            
        </Formik>
    )
}

export default LoginForm