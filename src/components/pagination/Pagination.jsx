import './Pagination.css';
import left from './../../img/pagination/Arrow Left.svg';
import right from './../../img/pagination/Arrow Right.svg';

export default function Pagination({ total, limit, currentPage, onPageChange }) {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const visibleCount = 6;
    const result = [];


    if (totalPages <= visibleCount + 2) {
      for (let i = 1; i <= totalPages; i++) {
        result.push(i);
      }
      return result;
    }

    if (currentPage <= visibleCount - 2) {

      for (let i = 1; i <= visibleCount; i++) {
        result.push(i);
      }
      result.push('dots');
      result.push(totalPages);
    }

    else if (currentPage >= totalPages - (visibleCount - 3)) {
      result.push(1);
      result.push('dots');
      for (let i = totalPages - (visibleCount - 1); i <= totalPages; i++) {
        result.push(i);
      }
    }

    else {
      result.push(1);
      result.push('dots');
      const start = currentPage - Math.floor(visibleCount / 2) + 1;
      const end = start + visibleCount - 1;
      for (let i = start; i <= end; i++) {
        result.push(i);
      }
      result.push('dots');
      result.push(totalPages);
    }

    return result;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="pagination">
      <button
        className="pagination__arrow"
        type='button'
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}>
        <img src={left} alt="arrow left" />
      </button>

      {visiblePages.map((page, index) => {
        if (page === 'dots') {
          return <div key={`dots-${index}`} className='pagination__dots'>...</div>
        }
        return (
          <button
            key={page}
            className={`pagination__btn ${currentPage === page ? 'pagination__btn--active' : ''}`}
            type='button'
            onClick={() => onPageChange(page)}>
            {page}
          </button>
        )
      })}

      <button
        className="pagination__arrow"
        type='button'
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}>
        <img src={right} alt="arrow right" />
      </button>
    </div>
  )
}