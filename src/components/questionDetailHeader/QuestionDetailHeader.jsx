import "./QuestionDetailHeader.css";
import filterBtn from "../../img/question/Button with icon.svg";

const QuestionDetailHeader = ({ question, openFilter }) => {
  return (
    <section className="question-header">
      {question?.imageSrc && (
        <img
          src={question?.imageSrc}
          alt=""
          className="question-header__icon"
        />
      )}
      <div className="question-header__content">
        <h1 className="question-header__title">{question?.title}</h1>
        <p className="question-header__description">{question?.description}</p>
      </div>

      <button className="filter-btn" onClick={openFilter}>
        <img src={filterBtn} />
      </button>
    </section>
  );
};

export default QuestionDetailHeader;
