import { Products } from '@/types/type'
import css from './ProductItem.module.css'
import Image from 'next/image'
import Button from '../Button/Button'
import Link from 'next/link'

type Props = {
    product: Products,
}
const ProductItem = ({product}: Props)=> {

    return (
        <li className={css.productItem}>
            <Image 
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
                        <span className={css.name}>{product.name}</span>
                        <span className={css.suppliers}>{product.suppliers}</span>
                    </div>
                        <span className={css.price}>₴ {product.price}</span>
                </div>

                <div className={css.footerCard}>
                    <Button variant='addCard'>Add to cart</Button>
                    <Link className={css.link} href='#'>Details</Link>
                </div>
                
               
            </div>    
                

        </li>
    )
}

export default ProductItem