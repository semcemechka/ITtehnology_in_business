import React from 'react';

const typeColors = {
  expense: { bg: '#FFEBEE', text: '#C62828', label: 'Расход' },
  income: { bg: '#E8F5E9', text: '#2E7D32', label: 'Доход' },
};

const categoryColors = {
  'Продукты': '#4CAF50',
  'Зарплата': '#2196F3',
  'Транспорт': '#FF9800',
  'Развлечения': '#9C27B0',
  'Здоровье': '#F44336',
  'Покупки': '#E91E63',
  'Дополнительный доход': '#00BCD4',
  'Другое': '#9E9E9E',
};

function formatDate(dateStr) {
  const months = ['янв.', 'фев.', 'мар.', 'апр.', 'май', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'ноя.', 'дек.'];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📭</span>
        <p>Транзакции не найдены</p>
        <p className="empty-hint">Попробуйте изменить параметры поиска или фильтрации</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <table className="transactions-table">
        <thead>
          <tr>
            <th className="col-checkbox"></th>
            <th className="col-date">Дата</th>
            <th className="col-description">Описание</th>
            <th className="col-category">Категория</th>
            <th className="col-amount">Сумма</th>
            <th className="col-type">Тип</th>
            <th className="col-actions"></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => {
            const typeStyle = typeColors[t.type] || typeColors.expense;
            const catColor = categoryColors[t.category] || '#9E9E9E';
            return (
              <tr key={t.id} className="transaction-row">
                <td className="col-checkbox">
                  <input type="checkbox" className="row-checkbox" />
                </td>
                <td className="col-date">{formatDate(t.date)}</td>
                <td className="col-description">
                  <span className="transaction-icon" style={{ backgroundColor: catColor + '20' }}>
                    {t.icon}
                  </span>
                  {t.description}
                </td>
                <td className="col-category">
                  <span className="category-badge" style={{ backgroundColor: catColor + '15', color: catColor }}>
                    {t.category}
                  </span>
                </td>
                <td className={`col-amount ${t.type}`}>
                  {t.type === 'expense' ? '-' : '+'} {t.amount.toLocaleString('ru-RU')} ₽
                </td>
                <td className="col-type">
                  <span
                    className="type-badge"
                    style={{ backgroundColor: typeStyle.bg, color: typeStyle.text }}
                  >
                    {typeStyle.label}
                  </span>
                </td>
                <td className="col-actions">
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(t.id)}
                    title="Удалить"
                  >
                    ⋮
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;