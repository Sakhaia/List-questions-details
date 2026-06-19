import "./QuestionDetailAnswer.css";
import { useState } from "react";
import { Markdown } from "../../components/markdown/Markdown";
import arr from "../../img/question/Expand.svg";

const QuestionDetailAnswer = ({ title, question, collapsible = false }) => {
  const [isOpenAnswer, setIsOpenAnswer] = useState(false);
  return (
    <section
      className={`question-answer ${collapsible && !isOpenAnswer ? "collapsed" : ""}`}
    >
      <span className="question-answer__label">{title}</span>
      <div className="question-answer__content">
        <Markdown text={question} />
      </div>

      {collapsible &&
        (isOpenAnswer ? (
          <button
            className="question-answer__collapse-btn"
            onClick={() => setIsOpenAnswer((prev) => !prev)}
          >
            Свернуть
            <img src={arr} />
          </button>
        ) : (
          <div className="question-answer__overlay">
            <button
              className="question-answer__expand-btn"
              onClick={() => setIsOpenAnswer((prev) => !prev)}
            >
              Развернуть
              <img src={arr} />
            </button>
          </div>
        ))}
    </section>
  );
};

export default QuestionDetailAnswer;
