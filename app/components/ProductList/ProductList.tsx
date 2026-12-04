import { Products } from '@/types/type'
import ProductItem from '../ProductItem/ProductItem'
import css from './ProductList.module.css'

type Props = {
    data: Products[],
}

const ProductList = ({data}: Props) => {
    
    return (
        <ul className={css.productList}>
            {data.map((product)=> (

                <ProductItem key={product._id} product={product} />
            ))}
            
        </ul>
    )
}

export default ProductList