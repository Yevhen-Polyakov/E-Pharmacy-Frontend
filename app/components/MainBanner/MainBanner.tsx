import Image from 'next/image'
import css from './MainBanner.module.css'

const MainBanner = () => {
    return (
        <section className={css.hero}>
          <div className="container">
            <div className={css.content}>
                <h1 className={css.title}>Your medication delivered</h1>
                <p className={css.text}>Say goodbye to all your healthcare worries with us</p>
            
            

            <picture>
            <source srcSet='/Hero-Desctop2x.webp'
                media='(min-width: 1440px) and (min-resolution: 2dppx)' 
            />

            <source srcSet='/Hero-Desctop1x.webp'
                media='(min-width: 1440px)' />

            <source srcSet="/hero-Tablet2x.webp"
                media="(min-width: 768px) and (min-resolution: 2dppx)"
            />

            <source srcSet="/hero-Tablet1x.webp"
                media="(min-width: 768px)"
            />

            <source 
                srcSet='/Hero-mobile2x.webp'
                media='(min-resolution: 2dppx)'
            />

            <Image 
                className={css.img}
                src='/Hero-mobile1x.webp'
                alt='Hero Img'
                sizes="(max-width: 371px) calc(100vw - 40px), (max-width: 767px) 331px, 704px"
                width={331}
                height={312}
                loading="eager"/>    
            </picture>
            </div>
          </div>
        </section>
    )
}

export default MainBanner