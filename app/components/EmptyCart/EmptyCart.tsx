import Link from 'next/link'
import css from './EmptyCart.module.css'

const EmptyCart = () => (
    <div className={css.empty} role="status">
        <p className={css.title}>Cart is empty...</p>
        <Link className={css.link} href="/medicine">Browse medicines</Link>
    </div>
)

export default EmptyCart
