import './QuestionMeta.css';

const QuestionMeta = ({rate, complexity}) => {
    const bodyItems = [
    { label: "Рейтинг:", value: rate },
    { label: "Сложность:", value: complexity },
  ];
  return (
    <>
       {bodyItems.map((item) => (
          <div className="question-card__body-item" key={item.label}>
            <span className="question-card__body-label">{item.label}</span>
            <span className="question-card__badge">{item.value ?? "-"}</span>
          </div>
        ))}
    </>
  )
}

export default QuestionMeta
