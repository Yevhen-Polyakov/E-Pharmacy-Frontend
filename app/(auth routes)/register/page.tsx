import AuthSection from "@/app/components/AuthSection/AuthSection"
import RegisterForm from "@/app/components/RegisterForm/RegisterForm"
import css from './Register.module.css'
import Image from "next/image"

const Register = () => {
    return (
        <div className={css.registerPage}>
            <div className={css.content}>
                <AuthSection>
                    <RegisterForm/>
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

export default Register