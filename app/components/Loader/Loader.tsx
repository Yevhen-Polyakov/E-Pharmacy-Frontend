import css from './Loader.module.css'

const Loader = () => (
    <div className={css.loader} role="status" aria-live="polite">
        <span className={css.indicator} aria-hidden="true">
            <span className={css.spinner} />
            <span className={css.cross} />
        </span>
        <span className={css.label}>Loading...</span>
    </div>
)

export default Loader
