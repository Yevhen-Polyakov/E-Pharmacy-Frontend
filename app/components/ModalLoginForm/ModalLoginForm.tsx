import LoginForm from '../LoginForm/LoginForm'
import css from './ModalLoginForm.module.css'

type Props = {
    closeModal: ()=> void;
}

const ModalLoginForm = ({ closeModal }:Props) => {
    return(
        <section className={css.loginWrap}>
            <div className={css.headerLogin}>
                <h1 className={css.title}>Log in to your account</h1>
                <p className={css.text}>Please login to your account before continuing.</p>
            </div>

            <LoginForm redirectTo='/cart' onSuccess={closeModal} isModal={true}/>

        </section>
    )
}

export default ModalLoginForm