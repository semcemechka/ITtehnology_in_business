const pool = require('../db/database');

// GET /api/tasks — список задач с поиском, фильтрами и сортировкой
exports.getTasks = async (req, res) => {
  try {
    const {
      search, status, priority, category_id,
      sort_by = 'created_at', order = 'DESC'
    } = req.query;

    let query = `SELECT t.*, c.name AS category_name
                 FROM tasks t
                 LEFT JOIN categories c ON t.category_id = c.id`;
    const conditions = [];
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      conditions.push(`t.title ILIKE $${params.length}`);
    }
    if (status) {
      params.push(status);
      conditions.push(`t.status = $${params.length}`);
    }
    if (priority) {
      params.push(priority);
      conditions.push(`t.priority = $${params.length}`);
    }
    if (category_id) {
      params.push(category_id);
      conditions.push(`t.category_id = $${params.length}`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    const allowedSort = ['created_at', 'due_date', 'priority', 'title', 'status'];
    const safeSort = allowedSort.includes(sort_by) ? sort_by : 'created_at';
    const safeOrder = String(order).toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    query += ` ORDER BY t.${safeSort} ${safeOrder}`;

    const result = await pool.query(query, params);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка получения задач', details: err.message });
  }
};

// GET /api/tasks/:id — одна задача
exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({ error: 'Некорректный ID задачи' });
    }

    const result = await pool.query(
      `SELECT t.*, c.name AS category_name
       FROM tasks t
       LEFT JOIN categories c ON t.category_id = c.id
       WHERE t.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Задача не найдена' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка получения задачи', details: err.message });
  }
};

// POST /api/tasks — создание
exports.createTask = async (req, res) => {
  try {
    const { title, description, category_id, priority, status, due_date } = req.body;

    const result = await pool.query(
      `INSERT INTO tasks (title, description, category_id, priority, status, due_date)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        title.trim(),
        description || null,
        category_id || null,
        priority || 'medium',
        status || 'new',
        due_date || null
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Указанная категория не существует' });
    }
    if (err.code === '23514') {
      return res.status(400).json({ error: 'Недопустимое значение приоритета или статуса' });
    }
    res.status(500).json({ error: 'Ошибка создания задачи', details: err.message });
  }
};

// PUT /api/tasks/:id — обновление
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category_id, priority, status, due_date } = req.body;

    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Задача не найдена' });
    }

    const result = await pool.query(
      `UPDATE tasks SET
         title = $1,
         description = $2,
         category_id = $3,
         priority = $4,
         status = $5,
         due_date = $6,
         updated_at = NOW()
       WHERE id = $7 RETURNING *`,
      [
        title.trim(),
        description ?? null,
        category_id ?? null,
        priority || 'medium',
        status || 'new',
        due_date || null,
        id
      ]
    );

    res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Указанная категория не существует' });
    }
    if (err.code === '23514') {
      return res.status(400).json({ error: 'Недопустимое значение приоритета или статуса' });
    }
    res.status(500).json({ error: 'Ошибка обновления задачи', details: err.message });
  }
};

// PATCH /api/tasks/:id/status — смена статуса
exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ['new', 'in_progress', 'done'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Статус должен быть: new, in_progress или done' });
    }

    const result = await pool.query(
      'UPDATE tasks SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Задача не найдена' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка изменения статуса', details: err.message });
  }
};

// DELETE /api/tasks/:id — удаление
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Задача не найдена' });
    }
    res.status(200).json({ message: 'Задача успешно удалена', task: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка удаления задачи', details: err.message });
  }
};

// GET /api/stats — статистика
exports.getStats = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'done') AS completed,
        COUNT(*) FILTER (WHERE status = 'new') AS new_tasks,
        COUNT(*) FILTER (WHERE status = 'in_progress') AS in_progress,
        COUNT(*) FILTER (WHERE status <> 'done') AS active,
        COUNT(*) FILTER (WHERE due_date < CURRENT_DATE AND status <> 'done') AS overdue
      FROM tasks
    `);

    const row = result.rows[0];
    res.status(200).json({
      total: Number(row.total),
      completed: Number(row.completed),
      new: Number(row.new_tasks),
      in_progress: Number(row.in_progress),
      active: Number(row.active),
      overdue: Number(row.overdue)
    });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка получения статистики', details: err.message });
  }
};