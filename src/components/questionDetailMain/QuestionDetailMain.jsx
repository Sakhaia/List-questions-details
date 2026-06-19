import './QuestionDetailMain.css';
import QuestionDetailHeader from "../questionDetailHeader/QuestionDetailHeader";
import QuestionDetailNavigation from "../questionDetailNavigation/QuestionDetailNavigation";
import QuestionDetailAnswer from "../questionDetailAnswer/QuestionDetailAnswer";

const QuestionDetailMain = ({ question, prev, next, openFilter }) => {
  return (
    <div className="question-detail__main">
      <QuestionDetailHeader question={question} openFilter={openFilter} />
      <QuestionDetailNavigation prev={prev} next={next} />

      <QuestionDetailAnswer
        title="Краткий ответ"
        question={question?.shortAnswer}
      />
      <QuestionDetailAnswer
        title="Развёрнутый ответ"
        question={question?.longAnswer}
        collapsible
      />
    </div>
  );
};

export default QuestionDetailMain;
