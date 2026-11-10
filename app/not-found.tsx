import Link from 'next/link'
import css from './not-found.module.css'

export default function NotFound() {
    return (
        <section className={`${css.notFound} container`}>
            <div className={css.card}>
                <span className={css.icon} aria-hidden="true" />
                <p className={css.code}>404</p>
                <h1 className={css.title}>Page not found</h1>
                <p className={css.message}>
                    Sorry, we couldn&apos;t find the page you&apos;re looking for.
                </p>
                <Link className={css.link} href="/">
                    Back to home
                </Link>
            </div>
        </section>
    )
}
