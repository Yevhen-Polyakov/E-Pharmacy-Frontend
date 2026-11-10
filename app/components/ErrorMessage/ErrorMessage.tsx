import Button from '../Button/Button';
import css from './ErrorMessage.module.css'

type ErrorMessageProps = {
    title: string;
    error: Error;
    reset: () => void;
}

const ErrorMessage = ({ error, reset, title }: ErrorMessageProps) => (
    <div className={css.error} role="alert">
        <span className={css.icon} aria-hidden="true">!</span>
        <div className={css.content}>
            <p className={css.title}>{title}</p>
            <p className={css.message}>{error.message}</p>
            <Button className={css.retry} type="button" onClick={reset}>
                Try again
            </Button>
        </div>
    </div>
)

export default ErrorMessage
