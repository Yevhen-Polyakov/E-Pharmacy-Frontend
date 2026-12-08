import Link from 'next/link'
import css from './HeaderMain.module.css'
import Image from 'next/image'
import BurgerMenu from '../BurgerMenu/BurgerMenu'
import UserBar from '../UserBar/UserBar'
import AuthSection from '../AuthenticationLinks/AuthenticationLinks'
import UserNav from '../UserNav/UserNav'

const HeaderMain = () => {
    return (
        <header className={css.header}>
            <div className="container">
                <div className={css.headerWrap}>
                    <Link href="/" aria-label='Home' className={css.wrapLogo}>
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

                        <span className={css.logoText}>E-Pharmacy</span>

                    </Link>
                    <UserNav onNavigate={() => undefined}/>
                    <UserBar/>
                    <AuthSection isMainPage={true}/>

                    <BurgerMenu iconVariant="burgerGreen"/>
                </div>
            </div>
        </header>
    )
}

export default HeaderMain