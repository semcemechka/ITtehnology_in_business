import React from 'react';

const categoryColors = {
  'Все': '#4CAF50',
  'Продукты': '#4CAF50',
  'Транспорт': '#FF9800',
  'Развлечения': '#9C27B0',
  'Здоровье': '#F44336',
  'Покупки': '#E91E63',
  'Зарплата': '#2196F3',
  'Дополнительный доход': '#00BCD4',
  'Другое': '#9E9E9E',
};

function CategoryTabs({ categories, counts, activeCategory, onCategoryChange }) {

  const displayCategories = ['Все', 'Продукты', 'Транспорт', 'Развлечения', 'Здоровье', 'Покупки'];

  return (
    <div className="category-tabs">
      {displayCategories.map((cat) => {
        const count = counts[cat] || 0;
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            className={`category-tab ${isActive ? 'active' : ''}`}
            style={isActive ? { backgroundColor: categoryColors[cat] || '#4CAF50' } : {}}
            onClick={() => onCategoryChange(cat)}
          >
            {cat} ({count})
          </button>
        );
      })}
    </div>
  );
}

export default CategoryTabs;