import React, { useState } from 'react';

const chartColors = [
  '#4CAF50', '#E91E63', '#FF9800', '#9C27B0',
  '#F44336', '#2196F3', '#00BCD4', '#9E9E9E',
];

function ExpensesChart({ data }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const total = data.reduce((sum, item) => sum + item.amount, 0);

  let cumulativePercent = 0;
  const gradientStops = data.map((item, index) => {
    const start = cumulativePercent;
    cumulativePercent += item.percent;
    return `${chartColors[index % chartColors.length]} ${start}% ${cumulativePercent}%`;
  });

  const gradient = `conic-gradient(${gradientStops.join(', ')})`;

  return (
    <div className="expenses-chart">
      <div className="chart-header">
        <h3>Расходы по категориям</h3>
        <button className="chart-link">Все &gt;</button>
      </div>

      <div className="chart-body">
        <div className="donut-chart-wrapper">
          <div
            className="donut-chart"
            style={{ background: gradient }}
          >
            <div className="donut-hole">
              <span className="donut-total">{total.toLocaleString('ru-RU')} ₽</span>
              <span className="donut-label">Всего расходов</span>
            </div>
          </div>
        </div>

        <div className="chart-legend">
          {data.map((item, index) => (
            <div
              key={item.name}
              className={`legend-item ${hoveredIndex === index ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <span
                className="legend-dot"
                style={{ backgroundColor: chartColors[index % chartColors.length] }}
              />
              <span className="legend-name">{item.name}</span>
              <span className="legend-percent">{item.percent}%</span>
              <span className="legend-amount">{item.amount.toLocaleString('ru-RU')} ₽</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExpensesChart;