import React from 'react';

function SummaryCards({ summary }) {
  const cards = [
    {
      title: 'Доходы',
      value: summary.income,
      change: '+12%',
      changeLabel: 'по сравнению с прошлым месяцем',
      icon: '💰',
      color: '#4CAF50',
      bg: '#E8F5E9',
    },
    {
      title: 'Расходы',
      value: summary.expenses,
      change: '+8%',
      changeLabel: 'по сравнению с прошлым месяцем',
      icon: '💳',
      color: '#F44336',
      bg: '#FFEBEE',
    },
    {
      title: 'Баланс',
      value: summary.balance,
      change: '+15%',
      changeLabel: '',
      icon: '🏦',
      color: '#2196F3',
      bg: '#E3F2FD',
    },
    {
      title: 'Накопления',
      value: summary.savings,
      change: '+10%',
      changeLabel: '',
      icon: '🐷',
      color: '#9C27B0',
      bg: '#F3E5F5',
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <div key={card.title} className="summary-card">
          <div className="card-icon" style={{ backgroundColor: card.bg, color: card.color }}>
            {card.icon}
          </div>
          <div className="card-info">
            <span className="card-title">{card.title}</span>
            <span className="card-value">{card.value.toLocaleString('ru-RU')} ₽</span>
            {card.change && (
              <span className="card-change" style={{ color: card.color }}>
                ↑ {card.change} {card.changeLabel && <span className="change-label">{card.changeLabel}</span>}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;