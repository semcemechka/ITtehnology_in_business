SET client_encoding = 'UTF8';

INSERT INTO categories (name, description) VALUES
('Разработка', 'Задачи по программированию'),
('Тестирование', 'Проверка качества'),
('Дизайн', 'Работа с макетами')
ON CONFLICT (name) DO NOTHING;

INSERT INTO tasks (title, description, category_id, priority, status, due_date) VALUES
('Изучить Express.js', 'Настроить базовый сервер', 1, 'high', 'in_progress', '2026-12-12'),
('Настроить PostgreSQL', 'Подключить базу данных', 1, 'medium', 'done', '2026-11-25'),
('Написать API для задач', 'Реализовать CRUD операции', 1, 'high', 'new', '2026-12-18'),
('Протестировать API', 'Проверить через Thunder Client', 2, 'low', 'new', '2026-11-20'),
('Нарисовать макет интерфейса', 'Минимальный список задач', 3, 'medium', 'in_progress', '2026-12-20');