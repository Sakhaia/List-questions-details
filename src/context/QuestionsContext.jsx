import { createContext,  useState } from "react";
import { getPublicQuestions } from "../api/Api";

export const QuestionContext = createContext();

export const QuestionProvider = ({children}) => {
    const [allQuest, setAllQuest] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchQuest = async () => {
        if (loading) return;
        setLoading(true);

        try{
            const question = await getPublicQuestions({limit: 1000, page: 1});
            setAllQuest(question.data || [])
            
        } catch (error) {
            console.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <QuestionContext.Provider value={{
            allQuest,
            loading,
            fetchQuest
        }}>
            {children}
        </QuestionContext.Provider>
    )
}