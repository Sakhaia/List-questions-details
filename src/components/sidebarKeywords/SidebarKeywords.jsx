import "./SidebarKeywords.css";
import { Link } from "react-router-dom";

const SidebarKeywords = ({ question }) => {
  return (
    <>
      {question?.keywords.map((word) => (
        <Link
          key={word}
          className="question-detail__words"
          to={`/?keywords=${encodeURIComponent(word)}`}
        >
          #{word}
        </Link>
      ))}
    </>
  );
};

export default SidebarKeywords;
