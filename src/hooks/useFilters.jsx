import { useState } from "react";

export function useFilters () {
    const [specId, setSpecId] = useState(null);
    const [skillIds, setSkillIds] = useState([]);
    const [rates, setRates] = useState([]);
    const [complexities, setComplexities] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleItem = (setList, id) => {
        setList(prevList =>
            prevList.includes(id)
                ? prevList.filter(item => item !== id)
                : [...prevList, id]
        );
    };

    const handleSingleSelect = (setCurrent, current, id) => {
        setCurrent(current === id ? null : id);
    }

    return {
        specId, setSpecId,
        skillIds, setSkillIds,
        rates, setRates,
        complexities, setComplexities,
        searchQuery, setSearchQuery,
        toggleItem, handleSingleSelect
    }
}