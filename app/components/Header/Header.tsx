'use client'
import HeaderHome from '../HeaderHom/HeaderHome'
import { usePathname } from 'next/navigation'
import HeaderMain from '../HeaderMain/HeaderMain'

const Header = () => {
    const pathname = usePathname()

    return pathname === '/' ? <HeaderHome/> : <HeaderMain/>

    
      
    
}

export default Header