import { useState } from 'react';
import './QuestionCard.css';
import arrowDown from './../../img/question-card/Vector-down.svg';
import QuestionBody from '../questionBody/QuestionBody';

export default function QuestionCard({ question }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={`question-card ${isOpen ? 'question-card--active' : ''}`}>
            <button className="question-card__header" type="button" onClick={() => setIsOpen(!isOpen)}>
                <span className="question-card__title">
                    {question ? question.title : 'Загрузка...'}
                </span>
                <img
                    src={arrowDown}
                    alt=""
                    className="question-card__icon"
                />
            </button>

            {isOpen && (<QuestionBody question={question} />)}
        </div>
    )
}