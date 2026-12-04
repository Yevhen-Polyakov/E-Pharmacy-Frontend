import Button from '../Button/Button';
import css from './Pagination.module.css'
import { useSyncExternalStore } from 'react'
import ReactPaginate from 'react-paginate'

const tabletQuery = '(min-width: 768px)'

const subscribeToViewport = (callback: () => void) => {
    const mediaQuery = window.matchMedia(tabletQuery)
    mediaQuery.addEventListener('change', callback)
    return () => mediaQuery.removeEventListener('change', callback)
}

const isTabletOrDesktop = () => window.matchMedia(tabletQuery).matches
const isServerTabletOrDesktop = () => false

interface PaginationProps {
    totalPages: number;
    currentPage: number;
    onPageChange: (NextPage: number) => void
}

export  default function Pagination ({totalPages, currentPage, onPageChange}: PaginationProps){
    const isWide = useSyncExternalStore(subscribeToViewport, isTabletOrDesktop, isServerTabletOrDesktop)
    const pageCount = Math.min(totalPages, isWide ? 3 : 2)
    const firstPage = Math.max(1, Math.min(
        currentPage - Math.floor((pageCount - 1) / 2),
        totalPages - pageCount + 1
    ))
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
            <div className={css.pagination}>
                <button className={css.pageControl} type="button" aria-label="Previous page"
                    disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>‹</button>
                <div className={css.pageNumbers}>
                    <ReactPaginate
                        pageCount={pageCount}
                        pageRangeDisplayed={pageCount}
                        marginPagesDisplayed={0}
                        forcePage={currentPage - firstPage}
                        pageLabelBuilder={(page) => page + firstPage - 1}
                        ariaLabelBuilder={(page) => `Page ${page + firstPage - 1}`}
                        onClick={({nextSelectedPage}) => {
                            if (nextSelectedPage !== undefined) onPageChange(firstPage + nextSelectedPage)
                            return false
                        }}
                        containerClassName={css.pages}
                        activeClassName={css.active}
                        previousClassName={css.hidden}
                        nextClassName={css.hidden}
                        previousLabel={null}
                        nextLabel={null}
                        breakLabel={null}
                    />
                    {firstPage + pageCount - 1 < totalPages && (
                        <span className={css.ellipsis} aria-hidden="true">...</span>
                    )}
                </div>
                <button className={css.pageControl} type="button" aria-label="Next page"
                    disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)}>›</button>
            </div>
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