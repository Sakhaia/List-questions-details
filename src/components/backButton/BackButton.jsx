import "./BackButton.css";
import { Link } from "react-router-dom";
import arrow from "../../img/question/Vector.png";

const BackButton = () => {
  return (
    <>
      <Link to="/" className="question-detail__btn">
        <img src={arrow} alt="" />
        <span>Назад</span>
      </Link>
    </>
  );
};

export default BackButton;
