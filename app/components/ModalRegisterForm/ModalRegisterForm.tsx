import RegisterForm from '../RegisterForm/RegisterForm'
import css from '../ModalLoginForm/ModalLoginForm.module.css'

type Props = {
    closeModal: ()=> void;
}

const ModalRegisterForm = ({closeModal}: Props) => {

    return(
        <section className={css.loginWrap}>
            <div className={css.headerLogin}>
                <h1 className={css.title}>Sign Up</h1>
                <p className={css.text}>Before proceeding, please register on our site.</p>
            </div>

            <RegisterForm redirectTo='/cart' onSuccess={closeModal} isModal={true}/>

        </section>
    )
}

export default ModalRegisterForm