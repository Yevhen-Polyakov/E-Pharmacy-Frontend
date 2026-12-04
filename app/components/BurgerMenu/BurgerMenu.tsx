'use client'

import { useEffect, useState } from "react"
import Button from "../Button/Button"
import Icon from "../Icon/Icon"
import css from './BurgerMenu.module.css'
import UserNav from "../UserNav/UserNav"
import AuthSection from "../AuthenticationLinks/AuthenticationLinks"

type BurgerMenuProps = {
    iconVariant: 'burger' | 'burgerGreen'
}

const BurgerMenu = ({ iconVariant }: BurgerMenuProps) => {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(()=> {
        document.body.style.overflow = isOpen ? 'hidden' : ''

        return ()=> {
            document.body.style.overflow = ''
        }
    }, [isOpen])

    const handleCloseMenu = () => {
        setIsOpen(false)
    } 

    const handleBackdropClick =(e: React.MouseEvent<HTMLDivElement>)=> {
        if(e.target === e.currentTarget) {
            handleCloseMenu()
        }
    }
  
    return (
        <>
            <Button 
                variant="burger"
                onClick={()=> setIsOpen(true)}
                aria-expanded={isOpen}
                aria-label="Open Burger">
                 <Icon variant={iconVariant}/>
            </Button>

            {isOpen && (
                <div className={css.backdrop}
                    onClick={handleBackdropClick}>
                    <div className={css.menu}>
                        <Button 
                            variant='close'
                            aria-label="close Burger"
                            type="button"
                            onClick={handleCloseMenu}>
                            <Icon variant="close"/>        
                        </Button>

                        <UserNav 
                            inBurgerMenu
                            onNavigate={handleCloseMenu}/>

                        <AuthSection inBurgerMenu onNavigate={handleCloseMenu}/>
                    </div>
                </div>
            )}
        </>
    )
} 

export default BurgerMenu