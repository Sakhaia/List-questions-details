import { useState } from "react";
import { getPublicQuestions } from "../api/Api";

export function useQuestions() {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);

    const addArrayParam = (params, paramName, array) => {
        if (array && array.length > 0) {
            params[paramName] = array.join(',');
        }
    };

    const loadQuestions = async (options) => {
        const {
            page = 1,
            limit = 1000,
            specId,
            skillIds,
            rates,
            complexities,
            searchQuery,
            expandRanges,
        } = options;

        setLoading(true);

        try {
            const params = {page, limit}

            if (specId) {
                params.specializationId = specId;
            }
            addArrayParam(params, 'skills', skillIds);
            addArrayParam(params, 'rate', rates);
            if (complexities.length > 0) {
                const expandedComplexity = expandRanges(complexities);
                params.complexity = expandedComplexity.join(',');
            }
            if (searchQuery && searchQuery.trim() !== '') {
                params.keywords = searchQuery.trim();
            }

            const result = await getPublicQuestions(params);
            setQuestions(result.data);
            setTotal(result.total);
        } catch (error) {
            console.error('Ошибка:', error);
        } finally {
            setLoading(false);
        }
    };


    return {
        questions,
        loading,
        total,
        loadQuestions
    }
}