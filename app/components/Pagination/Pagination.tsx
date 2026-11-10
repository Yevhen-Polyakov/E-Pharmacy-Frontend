import Button from '../Button/Button';
import css from './Pagination.module.css'
import ReactPaginate from 'react-paginate'

interface PaginationProps {
    totalPages: number;
    currentPage: number;
    onPageChange: (NextPage: number) => void
}

export  default function Pagination ({totalPages, currentPage, onPageChange}: PaginationProps){
    return(
        <div className={css.controls}>
            <Button
                type="button"
                variant="edgeButton"
                className={css.edgeButton}
                aria-label="First page"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(1)}
            >«</Button>
            <ReactPaginate
                pageCount={totalPages}
                pageRangeDisplayed={2}
                marginPagesDisplayed={0}
                onPageChange={({selected}) => onPageChange(selected + 1)}
                forcePage={currentPage - 1}
                containerClassName={css.pagination}
                activeClassName={css.active}
                previousLinkClassName={css.arrow}
                nextLinkClassName={css.arrow}
                disabledClassName={css.disabled}
                disabledLinkClassName={css.disabledArrow}
                nextLabel='›'
                previousLabel='‹'/>
            <Button
                type="button"
                variant="edgeButton"
                className={css.edgeButton}
                aria-label="Last page"
                disabled={currentPage >= totalPages}
                onClick={() => onPageChange(totalPages)}
            >»</Button>
        </div>
        )
}