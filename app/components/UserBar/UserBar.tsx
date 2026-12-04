import Link from 'next/link'
import Icon from '../Icon/Icon'
import css from './UserBar.module.css'
import { useQuery } from '@tanstack/react-query'
import { getCart, getMe } from '@/lib/clientApi'
import { useAuthstore } from '@/lib/store/authStore'

const UserBar = ()=> {
    const isAuthenticated = useAuthstore((state) => state.isAuthenticated)

    const {data}= useQuery({
        queryKey: ['cart'],
        queryFn: getCart,
        enabled: isAuthenticated,
    })

    const {data: user} = useQuery({
        queryKey: ['user'],
        queryFn: getMe,
        enabled: isAuthenticated,
    })

    const userName = isAuthenticated ? user?.username.charAt(0).toUpperCase() : undefined

    const cartCount = isAuthenticated ? data?.reduce((acc, item)=> acc + Number(item.products), 0) ?? 0 : 0

    return (
        <section className={css.userBar}>
            <Link href='/cart' className={css.cartWrap}>
                <Icon variant='cart'/>
                <span className={css.cartCount}>{cartCount}</span>
            </Link>

            <span className={css.userName}>{userName}</span>
            
        </section>
    )
}

export default UserBar