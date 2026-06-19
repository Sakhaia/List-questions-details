import { useState } from "react";
import { Link } from "react-router-dom";
import './QuestionMenu.css'

const QuestionMenu = ({questionId}) => {
  const [kebab, setKebab] = useState(false);

  const handleClick = () => {
    setKebab((prev) => !prev);
  };
  return (
    <div className="question-card__menu">
          <button
            className="question-card__menu-btn"
            type="button"
            onClick={handleClick}>
              
            <span className="kebab-icon">
              <span className="kebab-dot"></span>
              <span className="kebab-dot"></span>
              <span className="kebab-dot"></span>
            </span>
          </button>

          {kebab && (
            <div className="dropdown">
              <Link to={`/question/${questionId}`} style={{color: 'var(--textColor)'}}>Подробнее</Link>
            </div>
          )}
        </div>
  )
}

export default QuestionMenu
