import "./SidebarSkillBtn.css";
import { useNavigate } from "react-router-dom";

const SidebarSkillBtn = ({ question }) => {
  const navigate = useNavigate();
  const handleSkillClick = (skill) => {
    navigate(`/?skill=${encodeURIComponent(skill)}`);
  };
  return (
    <>
      {question?.questionSkills.map((skill) => (
        <button
          type="button"
          key={skill?.id}
          className="question-detail__skill-tag"
          onClick={() => handleSkillClick(skill?.title)}
        >
          <img
            src={question?.imageSrc}
            alt=""
            className="question-detail__skill-icon"
          />
          {skill?.title}
        </button>
      ))}
    </>
  );
};

export default SidebarSkillBtn;
