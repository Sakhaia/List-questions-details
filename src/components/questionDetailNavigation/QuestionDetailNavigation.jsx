import "./QuestionDetailNavigation.css";
import { Link } from "react-router-dom";
import left from "../../img/question/Alt Arrow Left.svg";
import right from "../../img/question/Alt Arrow Right.svg";

const QuestionDetailNavigation = ({ prev, next }) => {
  return (
    <nav className="question-navigation">
      <Link to={`/question/${prev?.id}`} className="question-navigation__btn">
        <img src={left} alt="" />
        <span>Предыдущий</span>
      </Link>
      <Link to={`/question/${next?.id}`} className="question-navigation__btn">
        <span>Следующий</span>
        <img src={right} alt="" />
      </Link>
    </nav>
  );
};

export default QuestionDetailNavigation;
