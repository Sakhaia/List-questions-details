import "./QuestionDetailSidebar.css";
import SidebarTitle from "../sidebarTitle/SidebarTitle";
import QuestionMeta from "../questionMeta/QuestionMeta";
import SidebarSkillBtn from "../sidebarSkillBtn/SidebarSkillBtn";
import SidebarKeywords from "../sidebarKeywords/SidebarKeywords";
import closeBtn from "../../img/filter/Close button.svg";

const QuestionDetailSidebar = ({ question, onClose, isOpen }) => {
  return (
    <section
      className={`question-detail__sidebar ${isOpen ? "sidebar--open" : ""}`}
    >
      <SidebarTitle title="Уровень:">
        <div className="sidebar-meta__item">
          <QuestionMeta
            rate={question?.rate}
            complexity={question?.complexity}
          />
        </div>
      </SidebarTitle>

      <SidebarTitle title="Навыки:">
        <div className="question-detail__skills">
          <SidebarSkillBtn question={question} />
        </div>
      </SidebarTitle>

      <SidebarTitle title="Ключевые слова:">
        <div className="question-detail__keywords">
          <SidebarKeywords question={question} />
        </div>
      </SidebarTitle>

      <button
        className="filter__close"
        onClick={onClose}
        aria-label="Закрыть фильтр"
      >
        <img src={closeBtn} alt="" />
      </button>
    </section>
  );
};

export default QuestionDetailSidebar;
