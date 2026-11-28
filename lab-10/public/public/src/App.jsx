import { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar.jsx';
import SearchBar from './components/SearchBar.jsx';
import CategoryTabs from './components/CategoryTabs.jsx';
import AddTransactionButton from './components/AddTransactionButton.jsx';
import ExpensesChart from './components/ExpensesChart.jsx';
import TransactionList from './components/TransactionList.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import BudgetProgress from './components/BudgetProgress.jsx';

// Начальные данные
const initialTransactions = [
  { id: 1, date: '2026-10-28', description: 'Перекрёсток', category: 'Продукты', amount: 2450, type: 'expense', icon: '🛒' },
  { id: 2, date: '2026-10-27', description: 'Зарплата', category: 'Зарплата', amount: 85000, type: 'income', icon: '💼' },
  { id: 3, date: '2026-10-26', description: 'Яндекс Go', category: 'Транспорт', amount: 320, type: 'expense', icon: '🚗' },
  { id: 4, date: '2026-10-25', description: 'Подписка Netflix', category: 'Развлечения', amount: 799, type: 'expense', icon: '🎬' },
  { id: 5, date: '2026-10-24', description: 'Аптека Ригла', category: 'Здоровье', amount: 1200, type: 'expense', icon: '💊' },
  { id: 6, date: '2026-10-22', description: 'Покупка одежды', category: 'Покупки', amount: 4990, type: 'expense', icon: '👕' },
  { id: 7, date: '2026-10-21', description: 'Фитнес-клуб', category: 'Здоровье', amount: 2500, type: 'expense', icon: '💪' },
  { id: 8, date: '2026-10-20', description: 'Фриланс-проект', category: 'Дополнительный доход', amount: 15000, type: 'income', icon: '💻' },
  { id: 9, date: '2026-10-19', description: 'Пятёрочка', category: 'Продукты', amount: 1850, type: 'expense', icon: '🛒' },
  { id: 10, date: '2026-10-18', description: 'Такси', category: 'Транспорт', amount: 450, type: 'expense', icon: '🚕' },
  { id: 11, date: '2026-10-17', description: 'Кино', category: 'Развлечения', amount: 900, type: 'expense', icon: '🎥' },
  { id: 12, date: '2026-10-16', description: 'Ozon', category: 'Покупки', amount: 5800, type: 'expense', icon: '📦' },
];

const categoryIcons = {
  'Продукты': '🛒',
  'Зарплата': '💼',
  'Транспорт': '🚗',
  'Развлечения': '🎮',
  'Здоровье': '❤️',
  'Покупки': '🛍️',
  'Дополнительный доход': '💻',
  'Другое': '📌',
};

const budgetLimits = {
  'Продукты': 20000,
  'Транспорт': 10000,
  'Развлечения': 8000,
  'Здоровье': 7000,
  'Покупки': 15000,
};

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activeSection, setActiveSection] = useState('Главная');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [activeCategory, setActiveCategory] = useState('Все');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState('date-desc');

  // useEffect — имитация загрузки данных при монтировании
  useEffect(() => {
    console.log('FinBuddy приложение загружено');
    document.title = 'FinBuddy — Ваш личный бюджет';
  }, []);

  // useEffect — обновление заголовка при изменении количества транзакций
  useEffect(() => {
    const count = transactions.length;
    document.title = `FinBuddy — ${count} транзакций`;
  }, [transactions.length]);

  // Подсчёт количества транзакций по категориям
  const categoryCounts = useMemo(() => {
    const counts = { 'Все': transactions.length };
    transactions.forEach((t) => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  }, [transactions]);

  // Фильтрация и поиск
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Фильтр по категории
    if (activeCategory !== 'Все') {
      result = result.filter((t) => t.category === activeCategory);
    }

    // Поиск по названию/категории
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // Фильтр по дате
    if (selectedDate) {
      result = result.filter((t) => t.date === selectedDate);
    }

    // Сортировка
    if (sortBy === 'date-desc') {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'date-asc') {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'amount-desc') {
      result.sort((a, b) => b.amount - a.amount);
    }

    return result;
  }, [transactions, activeCategory, searchQuery, selectedDate, sortBy]);

  // Сводные карточки
  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expenses;
    const savings = 120000;
    return { income, expenses, balance, savings };
  }, [transactions]);

  // Расходы по категориям для диаграммы
  const expensesByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    const total = Object.values(map).reduce((s, v) => s + v, 0);
    return Object.entries(map).map(([name, amount]) => ({
      name,
      amount,
      percent: total > 0 ? Math.round((amount / total) * 100) : 0,
    }));
  }, [transactions]);

  // Добавление транзакции
  const handleAddTransaction = (newTransaction) => {
    const transaction = {
      ...newTransaction,
      id: Date.now(),
      icon: categoryIcons[newTransaction.category] || '📌',
    };
    setTransactions((prev) => [transaction, ...prev]);
    setIsModalOpen(false);
  };

  // Удаление транзакции
  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      <main className="main-content">
        {/* Верхняя панель */}
        <header className="top-bar">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
          <div className="top-bar-right">
            <select
              className="month-select"
              defaultValue="2026-10"
            >
              <option value="2026-10">Октябрь 2026</option>
              <option value="2026-09">Сентябрь 2026</option>
              <option value="2026-11">Ноябрь 2026</option>
            </select>
            <AddTransactionButton
              isOpen={isModalOpen}
              onOpen={() => setIsModalOpen(true)}
              onClose={() => setIsModalOpen(false)}
              onAdd={handleAddTransaction}
            />
            <div className="user-profile">
              <span className="notification-bell">🔔</span>
              <div className="user-info">
                <span className="user-name">Иван Петров</span>
                <span className="user-role">Пользователь</span>
              </div>
            </div>
          </div>
        </header>

        {/* Сводные карточки */}
        <SummaryCards summary={summary} />

        {/* Вкладки категорий + сортировка */}
        <div className="tabs-and-sort">
          <CategoryTabs
            categories={Object.keys(categoryCounts)}
            counts={categoryCounts}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">По дате (сначала новые)</option>
            <option value="date-asc">По дате (сначала старые)</option>
            <option value="amount-desc">По сумме (убывание)</option>
          </select>
        </div>

        {/* Основной контент: таблица + правая панель */}
        <div className="content-grid">
          <div className="left-panel">
            <TransactionList
              transactions={filteredTransactions}
              onDelete={handleDeleteTransaction}
            />
          </div>

          <div className="right-panel">
            <ExpensesChart data={expensesByCategory} />
            <BudgetProgress
              expensesByCategory={expensesByCategory}
              budgetLimits={budgetLimits}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;