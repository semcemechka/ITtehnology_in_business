import React from 'react';

const menuItems = [
  { id: 'Главная', icon: '🏠', label: 'Главная' },
  { id: 'Транзакции', icon: '📋', label: 'Транзакции' },
  { id: 'Бюджет', icon: '🕐', label: 'Бюджет' },
  { id: 'Цели', icon: '🎯', label: 'Цели' },
  { id: 'Аналитика', icon: '📊', label: 'Аналитика' },
  { id: 'Категории', icon: '🏷️', label: 'Категории' },
  { id: 'Отчеты', icon: '📄', label: 'Отчеты' },
  { id: 'Настройки', icon: '⚙️', label: 'Настройки' },
];

function Sidebar({ activeSection, onSectionChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">📊</div>
        <div className="logo-text">
          <span className="logo-title">FinBuddy</span>
          <span className="logo-subtitle">Ваш личный бюджет</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionChange(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">👤</div>
        <div className="user-details">
          <span className="user-name">Иван Петров</span>
          <span className="user-role">Пользователь</span>
        </div>
        <button className="logout-btn" title="Выйти">🚪</button>
      </div>
    </aside>
  );
}

export default Sidebar;