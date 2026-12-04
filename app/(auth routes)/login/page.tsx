import Image from 'next/image'
import css from '../register/Register.module.css'
import AuthSection from '@/app/components/AuthSection/AuthSection'
import LoginForm from '@/app/components/LoginForm/LoginForm'

const LoginPage = () => {
    return (
        <div className={css.registerPage}>
            <div className={css.content}>
                <AuthSection variant='login'>
                    <LoginForm redirectTo='/medicine'/>
                </AuthSection>

                <picture>
                    <source
                        srcSet='/form-line2x.webp'
                        media='(min-resolution: 2dppx)'/>

                        <Image
                            className={css.formLine}
                            src='/form-line1x.webp'
                            alt='E-Pharmacy'
                            width={264}
                            height={249}
                            loading="eager"/>
                </picture>
            </div>
        </div>
    )
}

export default LoginPage