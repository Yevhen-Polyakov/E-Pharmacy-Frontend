'use client'

import Link from 'next/link'
import css from './AuthenticationLinks.module.css'
import Button from '../Button/Button';
import { useAuthstore } from '@/lib/store/authStore';
import { useRouter } from 'next/navigation';
import { logout } from '@/lib/clientApi';


type AuthProps = {
    onNavigate: ()=> void;
}
const AuthSection = ({onNavigate}: AuthProps) => {
    const router = useRouter()
    const {isAuthenticated}= useAuthstore()
    const clearIsAuthenticated = useAuthstore((state)=> state.clearIsAuthenticated)

    const handleLogout = async ()=> {
        await logout()
        clearIsAuthenticated()
        router.push('/login')
    }

    return  (
        <div className={css.wrap}>
            { isAuthenticated ? 
            <Button 
            onClick={handleLogout}
                variant='logout'>
                logout    
            </Button> : <ul className={css.list}>
                <li className={css.item}>
                    <Link 
                        href='/register'
                        aria-label='Register'
                        onClick={onNavigate}>Register</Link>
                </li>
                <li className={css.item}>
                    <Link 
                        href='/login' 
                        aria-label='Login'
                        onClick={onNavigate}>Login</Link>
                </li>
            </ul> }
            

        </div>
    )
}

export default AuthSection