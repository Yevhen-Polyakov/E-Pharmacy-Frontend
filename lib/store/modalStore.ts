import { create } from "zustand";

type ModalType = 'login' | 'register' | null;

type ModalStore = {
    isOpen: boolean;
    modalType: ModalType;
    openModal:(type: Exclude<ModalType, null>)=> void;
    closeModal: ()=> void;
}

const  useModalStore = create<ModalStore>((set)=> ({
    isOpen: false,
    modalType: null,

    openModal:(type)=> set({
        isOpen: true,
        modalType: type,
    }),

    closeModal:()=> set({
        isOpen: false,
        modalType: null,
    }),
}))

export default useModalStore