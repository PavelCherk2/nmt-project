import React from 'react';
import './QuestionsAnswers.css';

function Answer({ text, status, onClick }) {
  // status: 'default' | 'correct' | 'wrong'
  return (
    <button className={`answer answer--${status}`} onClick={onClick}>
      {text}
    </button>
  );
}

// Карточка с вопросом
function Question({ question, answers, correct }) {
  const [selected, setSelected] = React.useState(null);
  // null = не выбран, индекс = выбранный ответ

  function handleClick(index) {
    if (selected !== null) return; // заблокировать повторный клик
    setSelected(index);
  }

  function getStatus(index) {
    if (selected === null) return 'default';
    if (index === correct) return 'correct';       // всегда подсветить правильный
    if (index === selected) return 'wrong';        // выбранный неправильный
    return 'default';
  }

  return (
    <div className="card">
      <h2>{question}</h2>
      <div className="answers">
        {answers.map((ans, i) => (
          <Answer
            key={i}
            text={ans}
            status={getStatus(i)}
            onClick={() => handleClick(i)}
          />
        ))}
      </div>
      {selected !== null && (
        <p>{selected === correct ? '✅ Верно!' : '❌ Неверно!'}</p>
      )}
    </div>
  );
}

// Список всех карточек
export function BlockOfAnswers({ questions }) {
  return (
    <div>
      {questions.map(q => (
        <Question key={q.id} {...q} />
      ))}
    </div>
  );
}

