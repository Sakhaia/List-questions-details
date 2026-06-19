import filterBtn from './../../img/question-card/Filter button.svg';
import './PageHeader.css';

export default function PageHeader ({onFilterClick}) {
    return (
        <div className="page-header">
                <h1 className="page-title">Вопросы React, JavaScript</h1>

                <button className="page-filter-btn" onClick={onFilterClick}>
                    <img src={filterBtn} alt="Open the filter" />
                </button>
            </div>
    )
}