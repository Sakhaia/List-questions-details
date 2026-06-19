import "../questionDetail/QuestionDetailPage.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useQuestionContext } from "../../hooks/useQuestionContext";
import { useQuestionNavigation } from "../../hooks/useQuestionNavigation";
import QuestionDetailMain from "../../components/questionDetailMain/QuestionDetailMain";
import QuestionDetailSidebar from "../../components/questionDetailSidebar/QuestionDetailSidebar";
import BackButtom from "../../components/backButton/BackButton";

const QuestionDetailPage = () => {
  const { id } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { allQuest, loading, fetchQuest } = useQuestionContext();

  const openFilter = () => setIsFilterOpen((prev) => !prev);
  const closeFilter = () => setIsFilterOpen((prev) => !prev);

  useEffect(() => {
    if (allQuest.length === 0) {
      fetchQuest();
    }
  }, []);

  const { question, prevQuest, nextQuest } = useQuestionNavigation({
    allQuest,
    id,
  });

  if (loading && !question) return <p>Загрузка ...</p>

  return (
    <div className="question-detail">
      <BackButtom />

      <div className="question-detail__layout">
        <QuestionDetailMain
          question={question}
          prev={prevQuest}
          next={nextQuest}
          openFilter={openFilter}
        />

        <QuestionDetailSidebar
          question={question}
          isOpen={isFilterOpen}
          onClose={closeFilter}
        />
      </div>
    </div>
  );
};

export default QuestionDetailPage;
