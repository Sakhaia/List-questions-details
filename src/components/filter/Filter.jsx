import './Filter.css';
import React from 'react';
import loupe from './../../img/filter/Search Icon.svg';
import closeBtn from './../../img/filter/Close button.svg';
import { useState} from 'react';
import { FilterSection } from '../filterSection/FilterSection';
import { useFilterData } from '../../hooks/useFilterData';

const COMPLEXITIES = [
  { id: '1-3', title: '1-3' },
  { id: '4-6', title: '4-6' },
  { id: '7-8', title: '7-8' },
  { id: '9-10', title: '9-10' }];

const RATINGS = [
  { id: '1', title: '1' },
  { id: '2', title: '2' },
  { id: '3', title: '3' },
  { id: '4', title: '4' },
  { id: '5', title: '5' }];

const STATUS = ['Изученные', 'Не изученные', 'Все'];

export default React.memo(function Filter({
  onClose,
  selectedSpecId, onSpecChange,
  selectedSkillId, onSkillChange,
  selectedRates, onRateChange,
  selectedComplexities, onComplexity,
  searchQuery, onSearchChange
}) 
{
  const {specializations, skills, loading} = useFilterData();

  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [showAllComplexities, setShowAllComplexities] = useState(false);
  const [showAllRatings, setShowAllRatings] = useState(false);

  const specsData = specializations.data ?? [];
  const skillsData = skills.data ?? [];

  

  return (
    <div className="filter">
      <button className="filter__close" onClick={onClose} aria-label="Закрыть фильтр">
        <img src={closeBtn} alt="" />
      </button>

      <div className="filter__search">
        <img className="filter__search-icon" src={loupe} alt="search icon" />
        <input
          className="filter__input"
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Введите запрос..." />
      </div>

      {loading ? (
        <p className='filter__loading'>Загрузка ....</p>
      ) : (
        <>
          <FilterSection
            title='Специализация'
            items={specsData}
            showAll={showAllSpecs}
            setShowAll={setShowAllSpecs}
            renderItem={item => (
              <button
                key={item.id}
                className={`filter__tag ${selectedSpecId === item.id ? 'filter__tag--active' : ''}`}
                type='button'
                onClick={() => onSpecChange(item.id)}
              >
                <span>{item.title}</span>
              </button>
            )}
          />
          <FilterSection
            title="Навыки"
            items={skillsData}
            showAll={showAllSkills}
            setShowAll={setShowAllSkills}
            renderItem={(item) => (
              <button
                key={item.id}
                className={`filter__tag ${selectedSkillId.includes(item.id) ? 'filter__tag--active' : ''}`}
                type="button"
                onClick={() => onSkillChange(item.id)}
              >
                {item.imageSrc && <img src={item.imageSrc} alt="" className="filter__tag-icon" />}
                <span>{item.title}</span>
              </button>
            )}
          />

          <FilterSection
            title="Уровень сложности"
            items={COMPLEXITIES}
            showAll={showAllComplexities}
            setShowAll={setShowAllComplexities}
            renderItem={(item) => (
              <button
                key={item.id}
                className={`filter__tag ${selectedComplexities.includes(item.id) ? 'filter__tag--active' : ''}`}
                type="button"
                onClick={() => onComplexity(item.id)}
              >
                {item.title}
              </button>
            )}
          />

          <FilterSection
            title="Рейтинг"
            items={RATINGS}
            showAll={showAllRatings}
            setShowAll={setShowAllRatings}
            renderItem={(item) => (
              <button
                key={item.id}
                className={`filter__tag ${selectedRates.includes(item.id) ? 'filter__tag--active' : ''}`}
                type="button"
                onClick={() => onRateChange(item.id)}
              >
                {item.title}
              </button>
            )}
          />

          <section className="filter__section">
            <h3 className="filter__title">Статус</h3>
            <div className="filter__tags">
              {STATUS.map(stat => (
                <button
                  key={stat}
                  className={`filter__tag `}
                  type='button'>
                  {stat}
                </button>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
})