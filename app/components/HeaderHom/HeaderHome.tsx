import Image from "next/image"
import Link from "next/link"
import BurgerMenu from "../BurgerMenu/BurgerMenu"
import css from './HeaderHome.module.css'
import UserNav from "../UserNav/UserNav"
import AuthSection from "../AuthenticationLinks/AuthenticationLinks"

const HeaderHome = () => {
    return (
       <header className={`${css.header} container `}>
            
            <div className={css.headerWrap}>
                <div className={css.wrapLogo}>
                    <Link href="/" aria-label='Home'>
                        <picture>

                            <source srcSet="/logo-mobile2x.webp"
                                media="(min-width: 768px) and (min-resolution: 2dppx)"
                            />

                            <source srcSet="/logo-mobile1x.webp"
                                media="(min-width: 768px)"
                            />

                            <source 
                                srcSet='/logo-mobile2x.webp'
                                media='(min-resolution: 2dppx)'/>

                            <Image 
                                className={css.logo}
                                src='/logo-mobile1x.webp'
                                alt='Hero Img'
                                width={32}
                                height={32}
                                loading="eager"/>    
                        </picture>
                    </Link>

                    <span className={css.logoText}>E-Pharmacy</span>

                </div>

                <UserNav onNavigate={() => undefined}/>
                 <AuthSection/>

                <BurgerMenu iconVariant="burger"/>
            </div>
            
        </header>
    )
}

export default HeaderHome