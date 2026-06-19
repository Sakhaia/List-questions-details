import { useEffect, useState } from "react";
import { getQuestionById } from "../api/Api";


const useQuestionById = (id) => {
    const [question, setQuestion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchQuestions = async () => {
            try{
                setLoading(true);
                const data = await getQuestionById(id);
                setQuestion(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        fetchQuestions();
    }, [id])
  return {question, loading, error}
}

export {useQuestionById}
