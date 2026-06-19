import { useContext } from "react";
import { QuestionContext } from "../context/QuestionsContext";

export const useQuestionContext = () => useContext(QuestionContext);