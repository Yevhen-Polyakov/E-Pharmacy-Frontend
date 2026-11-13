'use client'

import * as Yup from "yup";
import { Formik, Form, Field, FormikHelpers, ErrorMessage } from "formik"
import css from './RegisterForm.module.css'
import Button from "../Button/Button"
import toast from "react-hot-toast";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useMutation } from "@tanstack/react-query";
import { useAuthstore } from "@/lib/store/authStore";
import { register } from "@/lib/clientApi";



const RegisterFormSchema = Yup.object().shape({
    username: Yup.string()
        .required()
        .trim()
        .min(2, 'Name must be at least 2 characters')
        .max(30),
    
    email: Yup.string()
        .email("Invalid email format")
        .trim()
        .required("Email is required"),
        
    phone: Yup.string()
        .required()
        .trim()
        .matches(/^\+?[0-9]{9,15}$/, 'Enter a valid phone number'),  
        
    password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/,
            'Password must contain uppercase, lowercase, number and special character'),    
})

type RegisterFormValues = {
    username: string;
    email: string;
    phone: string;
    password: string;
}

const initialValues: RegisterFormValues ={
    username: '',
    email: '',
    phone: '',
    password: '',
}

const RegisterForm = () => {
    const router = useRouter()
    const setUser = useAuthstore((state)=> state.setUser)

    const mutation = useMutation({
        mutationFn: register
        
    })

    const handleSubmit = async (
        values: RegisterFormValues,
        actions: FormikHelpers<RegisterFormValues>)=> {
            try{
                const res = await mutation.mutateAsync(values)
                    
                setUser(res)
                toast.success('You are successfully registered')    
                actions.resetForm()
                router.push('/medicine')
                  
            } catch(error) {
                const message = axios.isAxiosError(error) 
                    ? error.response?.data.error ?? error.response?.data.message ?? 'Registration failed' 
                    : 'Something went wrong'
                toast.error(message)
            }
        }

    return (
        <Formik 
            initialValues={initialValues} 
            validationSchema={RegisterFormSchema} 
            onSubmit={handleSubmit}>

            <Form>
                <div className={css.formWrap}>
                    <Field className={css.input} type='text' name='username' placeholder='User Name'/>
                    <ErrorMessage name='username' component='span' className={css.error}/>

                    <Field className={css.input} type='email' name='email' placeholder='Email'/>
                    <ErrorMessage name='email' component='span' className={css.error}/>

                    <Field className={css.input} type='tel' name='phone' placeholder='Phone'/>
                     <ErrorMessage name='phone' component='span' className={css.error}/>

                    <Field className={css.input} type='password' name='password' placeholder='Password'/> 
                    <ErrorMessage name='password' component='span' className={css.error}/>
                </div>

                <Button
                    type='submit' 
                    variant='form'>
                       {mutation.isPending ? 'Registering...' : 'Register'} 
                </Button>

                <Link className={css.link} href='/login'>Already have an account?</Link>
                

            </Form>

        </Formik>
    )
}

export default RegisterForm