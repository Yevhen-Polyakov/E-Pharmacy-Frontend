import Link from 'next/link'
import css from '../HeaderMain/HeaderMain.module.css'
import authCss from './AuthSection.module.css'
import Image from 'next/image'

type Props = {
    children: React.ReactNode,
    variant?: 'login',
}

const AuthSection = ({children, variant}: Props)=> {
    return(
        <section className={`${authCss.auth} ${variant === 'login' ? authCss.login : ''}`}>

            <div className={`${css.wrapLogo} ${authCss.marginBottom}`}>
                <Link href="/" aria-label='Home'>
                        <picture>
                            <source 
                                srcSet='/logo-green2x.webp'
                                media='(min-resolution: 2dppx)'/>

                            <Image 
                                className={css.logo}
                                src='/logo-green1x.webp'
                                alt='E-Pharmacy'
                                width={32}
                                height={32}
                                loading="eager"/>    
                        </picture>
                    </Link>

                    <span className={css.logoText}>E-Pharmacy</span>
            </div>

            <div className={authCss.titleWrap}>
                <picture>

                    <source 
                        srcSet='/tablet-Tablet2x.webp'
                        media='(min-width: 768px) and  (min-resolution: 2dppx)'/>

                    <source 
                        srcSet='/img-tabletMobile2x.webp'
                        media='(max-width: 767px) and (min-resolution: 2dppx)'/>

                        <Image
                            className={authCss.img}
                            src='/img-tabletMobile1x.webp'
                            alt='Tablet'
                            width={95}
                            height={93}
                            loading="eager"/>
                </picture>
                <h2 className={authCss.title}>Your medication, delivered Say goodbye to all <span className={authCss.span}>your healthcare</span> worries with us</h2>
            </div>
            {children}

            


        </section>
    )
}

export default AuthSection