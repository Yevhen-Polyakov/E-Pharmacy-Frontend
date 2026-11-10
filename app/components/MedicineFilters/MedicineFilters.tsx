'use client'

import * as Yup from "yup"
import { Formik, Form, Field } from 'formik'
import css from './MedicineFilters.module.css'
import Button from '../Button/Button'
import Icon from '../Icon/Icon'
import { Category } from "@/types/type"

type Props = {
    categories: Category[],
    onSearch: (search: string)=> void,
    onFilter: (category: string)=> void,
}

const ProductSchema = Yup.object().shape({
    search: Yup.string().trim(),
    category:  Yup.string(),
})

const initialValues = {
    search: '',
    category: '',
}

const MedicineFilters = ({categories, onSearch, onFilter}: Props) => {
    
    return(
        <section className={css.filtersWrap}>

           <Formik initialValues={initialValues} validationSchema={ProductSchema} onSubmit={(values) => onSearch(values.search)}>
            {({values}) => (
                <Form className={css.form}>
                    <div className={css.selectWrap}>
                        <Field as='select' className={css.select} name='category'>
                            
                            <option value="">Product category</option>

                           {categories.map((category)=> (
                                <option 
                                    className={css.option}
                                    key={category} 
                                    value={category}>{category}</option>
                           ))}
                        </Field>
                        <span className={css.selectIcon} aria-hidden="true">
                            <Icon variant='string'/>
                        </span>
                    </div>

                    <div className={css.searchWrap}>
                        <Field className={css.search} placeholder='Search medicine' type='text' name='search' />
                        
                        <Button  type='submit'>
                           <Icon variant='search'/>
                        </Button>
                    </div>
                    
                    <Button 
                        variant='filter'
                        type='submit'
                        onClick={()=> onFilter(values.category)}>
                        <Icon variant='filter'/>
                            Filter
                    </Button>
                </Form>
            )}
                  
           </Formik>

        </section>
    )
}

export default MedicineFilters