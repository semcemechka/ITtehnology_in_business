import React, { useState } from 'react';

const categories = [
  'Продукты', 'Транспорт', 'Развлечения', 'Здоровье',
  'Покупки', 'Зарплата', 'Дополнительный доход', 'Другое',
];

function AddTransactionButton({ isOpen, onOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    description: '',
    category: 'Продукты',
    amount: '',
    type: 'expense',
    date: new Date().toISOString().slice(0, 10),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description.trim() || !formData.amount) return;
    onAdd({
      ...formData,
      amount: parseFloat(formData.amount),
    });
    setFormData({
      description: '',
      category: 'Продукты',
      amount: '',
      type: 'expense',
      date: new Date().toISOString().slice(0, 10),
    });
  };

  if (!isOpen) {
    return (
      <button className="add-transaction-btn" onClick={onOpen}>
        <span className="btn-icon">＋</span> Добавить транзакцию
      </button>
    );
  }

  return (
    <>
      <button className="add-transaction-btn" onClick={onOpen}>
        <span className="btn-icon">＋</span> Добавить транзакцию
      </button>

      {/* Модальное окно */}
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Новая транзакция</h2>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>

          <form className="transaction-form" onSubmit={handleSubmit}>
            {/* Тип операции */}
            <div className="form-group">
              <label>Тип операции</label>
              <div className="type-toggle">
                <button
                  type="button"
                  className={`type-btn ${formData.type === 'expense' ? 'active expense' : ''}`}
                  onClick={() => setFormData((p) => ({ ...p, type: 'expense' }))}
                >
                  Расход
                </button>
                <button
                  type="button"
                  className={`type-btn ${formData.type === 'income' ? 'active income' : ''}`}
                  onClick={() => setFormData((p) => ({ ...p, type: 'income' }))}
                >
                  Доход
                </button>
              </div>
            </div>

            {/* Описание */}
            <div className="form-group">
              <label htmlFor="description">Название</label>
              <input
                id="description"
                type="text"
                name="description"
                placeholder="Например: Перекрёсток"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            {/* Категория */}
            <div className="form-group">
              <label htmlFor="category">Категория</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Сумма */}
            <div className="form-group">
              <label htmlFor="amount">Сумма (₽)</label>
              <input
                id="amount"
                type="number"
                name="amount"
                placeholder="0"
                min="0"
                step="0.01"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>

            {/* Дата */}
            <div className="form-group">
              <label htmlFor="date">Дата</label>
              <input
                id="date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Отмена
              </button>
              <button type="submit" className="btn-submit">
                Добавить
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddTransactionButton;