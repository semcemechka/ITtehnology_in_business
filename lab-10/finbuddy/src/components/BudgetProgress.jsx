import React from 'react';

const categoryIcons = {
  'Продукты': '🛒',
  'Транспорт': '🚗',
  'Развлечения': '🎮',
  'Здоровье': '❤️',
  'Покупки': '🛍️',
};

const categoryColors = {
  'Продукты': '#4CAF50',
  'Транспорт': '#FF9800',
  'Развлечения': '#9C27B0',
  'Здоровье': '#F44336',
  'Покупки': '#E91E63',
};

function BudgetProgress({ expensesByCategory, budgetLimits }) {
  const budgetData = Object.entries(budgetLimits)
    .map(([name, limit]) => {
      const spent = expensesByCategory.find((c) => c.name === name)?.amount || 0;
      const percent = Math.min(Math.round((spent / limit) * 100), 100);
      return { name, spent, limit, percent };
    })
    .filter((item) => item.spent > 0 || budgetLimits[item.name]);

  return (
    <div className="budget-progress">
      <div className="budget-header">
        <h3>Бюджет на месяц</h3>
        <div className="budget-controls">
          <select className="budget-month-select" defaultValue="2026-10">
            <option value="2026-10">Октябрь 2026</option>
          </select>
          <button className="budget-link">Все &gt;</button>
        </div>
      </div>

      <div className="budget-items">
        {budgetData.map((item) => {
          const color = categoryColors[item.name] || '#9E9E9E';
          const isOver = item.percent >= 90;
          return (
            <div key={item.name} className="budget-item">
              <div className="budget-item-header">
                <span className="budget-icon" style={{ backgroundColor: color + '15' }}>
                  {categoryIcons[item.name] || '📌'}
                </span>
                <span className="budget-name">{item.name}</span>
                <span className="budget-amounts">
                  {item.spent.toLocaleString('ru-RU')} / {item.limit.toLocaleString('ru-RU')} ₽
                </span>
                <span className={`budget-percent ${isOver ? 'over' : ''}`}>
                  {item.percent}%
                </span>
              </div>
              <div className="budget-bar-bg">
                <div
                  className="budget-bar-fill"
                  style={{
                    width: `${item.percent}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BudgetProgress;