import "./Main.css";
import Filter from "../../components/filter/Filter";
import Pagination from "../../components/pagination/Pagination";
import QuestionCard from "../../components/questionCard/QuestionCard";
import { useState, useEffect, useCallback } from "react";
import PageHeader from "../../components/page-header/PageHeader";
import { useFilters } from "../../hooks/useFilters";
import { useQuestions } from "../../hooks/useQuestions";
import { useSearchParams } from "react-router-dom";

function Main() {
  const [searchParams] = useSearchParams();
  // UI состояние, фильтр при сжатии
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Хуки: фильтрация, загрузка данных
  const {
    specId,
    setSpecId,
    skillIds,
    setSkillIds,
    rates,
    setRates,
    complexities,
    setComplexities,
    searchQuery,
    setSearchQuery,
    toggleItem,
    handleSingleSelect,
  } = useFilters();

  const { questions, total, loadQuestions } = useQuestions();

  useEffect(() => {
    const skillUrl = searchParams.get("skill");
    const keywordUrl = searchParams.get("keywords");
    if (skillUrl) {
      setSearchQuery(skillUrl);
    } else if (keywordUrl) {
      setSearchQuery(keywordUrl);
    }
  }, [searchParams]);

  const openFilter = () => setIsFilterOpen(true);
  const closeFilter = () => setIsFilterOpen(false);

  // Преобразование диапазона 'COMPLEXITIES' (в фильтре) в массив чисел
  const expandRanges = (ranges) => {
    const result = [];
    ranges.forEach((range) => {
      if (typeof range === "string" && range.includes("-")) {
        const [start, end] = range.split("-").map(Number);
        for (let i = start; i <= end; i++) {
          result.push(i);
        }
      } else {
        result.push(Number(range));
      }
    });
    return result;
  };

  // Общие параметры
  const getCommonParams = useCallback((page) => ({
    page,
    limit: 10,
    specId,
    skillIds,
    rates,
    complexities,
    searchQuery,
    expandRanges,
  }));

  // Эффект при изменении фильтров
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPage(1);
      loadQuestions(getCommonParams(1));
    }, 500);

    return () => clearTimeout(timer);
  }, [specId, skillIds, rates, complexities, searchQuery]);

  // Эффект для пагинации
  useEffect(() => {
    loadQuestions(getCommonParams(currentPage));
  }, [currentPage]);

  return (
    <>
      {/* Основная часть */}
      <div className="content-main">
        <PageHeader onFilterClick={openFilter} />
        {/* Вопросы */}
        {questions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))}
        {/* Пагинация */}
        <Pagination
          total={total}
          limit={10}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Фильтр */}
      <div className={`sidebar ${isFilterOpen ? "sidebar--open" : ""}`}>
        <Filter
          onClose={closeFilter}
          selectedSpecId={specId}
          onSpecChange={(id) => handleSingleSelect(setSpecId, specId, id)}
          selectedSkillId={skillIds}
          onSkillChange={(id) => toggleItem(setSkillIds, id)}
          selectedRates={rates}
          onRateChange={(id) => toggleItem(setRates, id)}
          selectedComplexities={complexities}
          onComplexity={(id) => toggleItem(setComplexities, id)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>
    </>
  );
}

export default Main;
