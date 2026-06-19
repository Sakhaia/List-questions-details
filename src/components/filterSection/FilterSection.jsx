import './FilterSection.css';

export function FilterSection({ title, items, renderItem, showAll, setShowAll, maxVisible = 5 }) {
  const visibleItems = showAll ? items : items.slice(0, maxVisible);
  const hasMore = items.length > maxVisible;
  return (
    <section className='filter__section'>
      <h3 className="filter__title">{title}</h3>
      <div className="filter__tags">
        {visibleItems.map(renderItem)}
      </div>
      {hasMore && (
        <button
          className="filter__show-all"
          type="button"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Свернуть' : 'Посмотреть все'}
        </button>
      )}
    </section>
  )
}