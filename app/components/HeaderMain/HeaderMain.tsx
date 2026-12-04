import Link from 'next/link'
import css from './HeaderMain.module.css'
import Image from 'next/image'
import BurgerMenu from '../BurgerMenu/BurgerMenu'
import UserBar from '../UserBar/UserBar'
import AuthSection from '../AuthenticationLinks/AuthenticationLinks'

const HeaderMain = () => {
    return (
        <header className={`${css.header} container`}>
             <div className={css.headerWrap}>
                <div className={css.wrapLogo}>
                    <Link href="/" aria-label='Home'>
                        <picture>
                            <source 
                                srcSet='/logo-green2x.webp'
                                media='(min-resolution: 2dppx)'/>

                            <Image 
                                className={css.logo}
                                src='/logo-green1x.webp'
                                alt='Hero Img'
                                width={32}
                                height={32}
                                loading="eager"/>    
                        </picture>
                    </Link>

                    <span className={css.logoText}>E-Pharmacy</span>

                </div>
                <UserBar/>
                <AuthSection/>

                <BurgerMenu iconVariant="burgerGreen"/>
            </div>
        </header>
    )
}

export default HeaderMain