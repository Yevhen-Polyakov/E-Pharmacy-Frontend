import Link from 'next/link'
import Icon from '../Icon/Icon'
import css from './UserBar.module.css'

const UserBar = ()=> {
    return (
        <section className={css.userBar}>
            <Link href='/cart' className={css.cartWrap}>
                <Icon variant='cart'/>
                <span className={css.cartCount}>0</span>
            </Link>

            <span className={css.userName}>Y</span>
            
        </section>
    )
}

export default UserBar