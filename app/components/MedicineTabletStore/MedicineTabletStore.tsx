import { NearestMedicine } from '@/types/type'
import css from './MedicineTabletStore.module.css'
import Icon from '../Icon/Icon';
import Link from 'next/link';
import Image from 'next/image';

type Props = {
    data: NearestMedicine[];
}

const MedicineTabletStore = ({data}: Props) => {
    return(
        <ul className={css.list}>
            {data.slice(0, 9).map((pharmacy)=> (

           <li 
                className={css.pharmacyCart} 
                key={pharmacy._id}>

                    <div className={css.headerCart}>
                        <h3 className={css.title}>{pharmacy.name.length > 12 
                            ? `${pharmacy.name.slice(0, 12)}...` : pharmacy.name}
                        </h3>      
                    </div>

                    <Image 
                            className={css.lineOne}
                            src='/line-1.webp'
                            width={59}
                            height={90}
                            alt='line img'
                        />

                        <Image 
                            className={css.lineTwo}
                            src='/line-2.webp'
                            width={121}
                            height={87}
                            alt='line img'
                        />

                        <Image
                            className={css.lineThree} 
                            src='/line-4.webp'
                            width={181}
                            height={90}
                            alt='line img'
                        />

                        <div className={css.info}>
                            <div className={css.address}>
                                <Icon variant='location'/>
                                <span className={css.location}>{pharmacy.address}</span>
                            </div>
                            
                            <div className={css.address}>
                                 <Icon variant='phone'/>
                                 <span className={css.location}>{pharmacy.phone}</span>
                            </div>
                        </div>

                        
                         <div className={css.footerPharmacy}> 
                            <Link className={css.link} href={`/medicine-store/${(pharmacy._id)}`}>Visit Store</Link>  
                            <div className={css.statusWrap}>
                                <span className={css.number}><Icon variant='star'/>{pharmacy.rating}</span>
                                <span className={pharmacy.status === 'open' ? css.open : css.closed}>
                                    {pharmacy.status === 'open' ? 'open' : 'close'}
                                </span>
                            </div>
                        </div>
                </li>
             ))}
            
        </ul>
    )
}

export default MedicineTabletStore