'use client'

import useModalStore from '@/lib/store/modalStore';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import css from './Modal.module.css'
import { createPortal } from 'react-dom';


type Props = {
    children: React.ReactNode;
}

const Modal = ({ children,}: Props) => {
    const closeModal = useModalStore((state)=> state.closeModal)
    
    return createPortal (
        <div className={css.overlay}  onClick={closeModal}>
            <div className={css.modal}
                onClick={(e)=> e.stopPropagation()}>
                {children}
                <Button
                    onClick={closeModal} 
                    variant='close'>
                    <Icon variant='closeModal'/>
                </Button>
            </div>
        </div>,
        document.body
    )
}

export default Modal