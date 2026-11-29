const validateTask = (req, res, next) => {
  const { title, priority, status, category_id, due_date } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    errors.push('Название задачи обязательно и должно быть непустой строкой.');
  } else if (title.length > 255) {
    errors.push('Название задачи не должно превышать 255 символов.');
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (priority !== undefined && !validPriorities.includes(priority)) {
    errors.push('Приоритет должен быть: low, medium или high.');
  }

  const validStatuses = ['new', 'in_progress', 'done'];
  if (status !== undefined && !validStatuses.includes(status)) {
    errors.push('Статус должен быть: new, in_progress или done.');
  }

  if (category_id !== undefined && category_id !== null) {
    if (!Number.isInteger(Number(category_id)) || Number(category_id) <= 0) {
      errors.push('ID категории должен быть положительным целым числом.');
    }
  }

  if (due_date !== undefined && due_date !== null && due_date !== '') {
    if (isNaN(Date.parse(due_date))) {
      errors.push('Дата выполнения должна быть в формате YYYY-MM-DD.');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Ошибка валидации', details: errors });
  }

  next();
};

module.exports = validateTask;