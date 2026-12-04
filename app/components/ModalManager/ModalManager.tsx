'use client'

import useModalStore from "@/lib/store/modalStore"
import Modal from "../Modal/Modal"
import ModalLoginForm from "../ModalLoginForm/ModalLoginForm"
import ModalRegisterForm from "../ModalRegisterForm/ModalRegisterForm"

const ModalManager = ()=> {
    const isOpen = useModalStore((state)=> state.isOpen)
    const modalType = useModalStore((state)=> state.modalType)
    const closeModal = useModalStore((state)=> state.closeModal)

    if(!isOpen) return null

    return(
        <Modal>
            {modalType === 'login' && (<ModalLoginForm closeModal={closeModal}/>)}
            {modalType === 'register' && (<ModalRegisterForm closeModal={closeModal}/>)}
        </Modal>
    )
} 
export default ModalManager