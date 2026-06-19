import "./QuestionBody.css";
import { Markdown } from "../markdown/Markdown";
import QuestionMeta from "../questionMeta/QuestionMeta";
import QuestionMenu from "../questionMenu/QuestionMenu";

export default function QuestionBody({ question }) {
  return (
    <>
      <div className="question-card__body">
        <QuestionMeta rate={question.rate} complexity={question.complexity} />
        <QuestionMenu questionId={question.id} />
      </div>

      <div className="question-content">
        <Markdown text={question.shortAnswer} />
      </div>
    </>
  );
}
