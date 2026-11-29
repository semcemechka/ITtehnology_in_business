# Task Manager API

Backend-приложение для управления персональными задачами.
Практическая работа №11, вариант 1.

## Стек

Node.js, Express, PostgreSQL (pg), dotenv, cors, nodemon.

## Структура проекта

```
task-manager-backend/
├── src/
│   ├── controllers/
│   │   ├── taskController.js
│   │   └── categoryController.js
│   ├── routes/
│   │   ├── taskRoutes.js
│   │   └── categoryRoutes.js
│   ├── middleware/
│   │   └── validateTask.js
│   ├── db/
│   │   └── database.js
│   ├── app.js
│   └── server.js
├── sql/
│   ├── schema.sql
│   └── seed.sql
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Установка и запуск

1. Установить зависимости:

```bash
npm install
```

2. Создать базу данных PostgreSQL:

```sql
CREATE DATABASE task_manager_db;
```

3. Выполнить скрипты `sql/schema.sql` и `sql/seed.sql`.

4. Создать файл `.env` в корне проекта:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager_db
DB_USER=postgres
DB_PASSWORD=ваш_пароль
PORT=3000
```

5. Запустить сервер:

```bash
npm run dev
```

Сервер доступен по адресу http://localhost:3000

## Модель данных

**categories** — категории задач: id (SERIAL PK), name (VARCHAR(50), UNIQUE, NOT NULL), description (TEXT).

**tasks** — задачи: id (SERIAL PK), title (VARCHAR(255), NOT NULL), description (TEXT), category_id (INTEGER, FK → categories.id, ON DELETE SET NULL), priority (VARCHAR(20), CHECK low/medium/high), status (VARCHAR(20), CHECK new/in_progress/done), due_date (DATE), created_at и updated_at (TIMESTAMP).

Связь: одна категория содержит много задач (один-ко-многим).

## Эндпоинты API

### Задачи

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | /api/tasks | Список задач с поиском, фильтрацией и сортировкой |
| GET | /api/tasks/:id | Задача по ID |
| POST | /api/tasks | Создать задачу |
| PUT | /api/tasks/:id | Обновить задачу |
| PATCH | /api/tasks/:id/status | Изменить статус задачи |
| DELETE | /api/tasks/:id | Удалить задачу |

Параметры запроса для GET /api/tasks: `search` (поиск по названию), `status`, `priority`, `category_id` (фильтры), `sort_by` (created_at, due_date, priority, title, status), `order` (ASC, DESC).

### Категории

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | /api/categories | Список категорий |
| POST | /api/categories | Создать категорию |
| PUT | /api/categories/:id | Обновить категорию |
| DELETE | /api/categories/:id | Удалить категорию |

### Статистика

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | /api/stats | Общее количество, выполненные, новые, в работе, активные, просроченные |

## Пример тела запроса

POST /api/tasks

```json
{
  "title": "Изучить Express.js",
  "description": "Настроить базовый сервер",
  "category_id": 1,
  "priority": "high",
  "status": "in_progress",
  "due_date": "2026-12-12"
}
```

## Валидация и обработка ошибок

Проверяются: наличие и тип названия, допустимость приоритета и статуса, корректность ID категории и формата даты, существование категории в БД.

Коды ответов: 200 — успех, 201 — создано, 400 — некорректные данные или нарушение ограничений БД, 404 — объект или маршрут не найден, 409 — конфликт уникальности, 500 — ошибка сервера.

Формат ошибки:

```json
{ "error": "Задача не найдена" }
```

Все SQL-запросы параметризованы, что защищает от SQL-инъекций. Параметры подключения хранятся в переменных окружения, файл `.env` исключён из репозитория.