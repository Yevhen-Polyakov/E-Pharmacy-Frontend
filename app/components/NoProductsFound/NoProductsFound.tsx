import css from './NoProductsFound.module.css'

const NoProductsFound = () => (
    <div className={css.empty} role="status">
        <p className={css.title}>Nothing was found for your request</p>
        
    </div>
)

export default NoProductsFound
