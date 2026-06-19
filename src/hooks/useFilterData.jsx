import { useState, useEffect } from 'react';
import { getSpecializations, getSkills } from '../api/Api';

const INITIAL_STATE = {
  data: [],
  total: 0,
  page: 1,
  limit: 10
};

export function useFilterData() {
  const [specializations, setSpecializations] = useState(INITIAL_STATE);
  const [skills, setSkills] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
      
        const [specsResponse, skillResponse] = await Promise.all([
          getSpecializations(),
          getSkills()
        ]);
          setSpecializations(specsResponse);
          setSkills(skillResponse);
          
      } catch (err) {
        console.error('Ошибка загрузки данных фильтра:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { specializations, skills, loading, error };
}