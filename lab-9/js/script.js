let lessons = [
  { id: 1, name: 'Web-программирование', date: '2026-10-16', time: '09:00', room: '301', teacher: 'Иванов С.Е.', note: 'Лекция. Тема: Введение в JavaScript', done: true },
  { id: 2, name: 'Базы данных', date: '2026-10-16', time: '11:00', room: '405', teacher: 'Петров А.И.', note: 'Практическое занятие', done: false },
  { id: 3, name: 'Практикум по веб-технологиям', date: '2026-10-16', time: '13:00', room: '301', teacher: 'Сидорова Н.В.', note: 'Лабораторная работа №1', done: false },
  { id: 4, name: 'Самостоятельная работа', date: '2026-10-16', time: '15:00', room: 'Дом', teacher: '', note: 'Подготовка отчёта', done: false },
  { id: 5, name: 'Английский язык', date: '2026-10-16', time: '17:00', room: '210', teacher: 'Кузнецов П.А.', note: 'Практическое занятие', done: true }
];

let currentDate = '2026-10-16';
let currentFilter = 'all';
let nextId = 6;
let deleteTargetId = null;

const els = {
  currentDateText: document.getElementById('currentDateText'),
  sidebarDateText: document.getElementById('sidebarDateText'),
  lessonsList: document.getElementById('lessonsList'),
  emptyState: document.getElementById('emptyState'),
  
  circlePath: document.getElementById('circlePath'),
  statPercentText: document.getElementById('statPercentText'),
  statDoneTotal: document.getElementById('statDoneTotal'),
  statPendingCount: document.getElementById('statPendingCount'),
  statDoneCount: document.getElementById('statDoneCount'),
  statHours: document.getElementById('statHours'),
  
  modalAdd: document.getElementById('modalAdd'),
  modalEdit: document.getElementById('modalEdit'),
  modalDelete: document.getElementById('modalDeleteConfirm'),

  addForm: document.getElementById('addForm'),
  editForm: document.getElementById('editForm'),
  addName: document.getElementById('addName'),
  addDate: document.getElementById('addDate'),
  addTime: document.getElementById('addTime'),
  addRoom: document.getElementById('addRoom'),
  addTeacher: document.getElementById('addTeacher'),
  addNote: document.getElementById('addNote'),
  
  editId: document.getElementById('editId'),
  editName: document.getElementById('editName'),
  editDate: document.getElementById('editDate'),
  editTime: document.getElementById('editTime'),
  editRoom: document.getElementById('editRoom'),
  editTeacher: document.getElementById('editTeacher'),
  editNote: document.getElementById('editNote'),
  
  toastContainer: document.getElementById('toastContainer')
};

const formatDateLong = (str) => {
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

const formatDateShort = (str) => {
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
};

const getEndTime = (start) => {
  const [h, m] = start.split(':').map(Number);
  return `${String(h+1).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
};

const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
};

const showToast = (msg, type = 'info') => {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = type === 'success' ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> ${msg}` : msg;
  els.toastContainer.appendChild(t);
  setTimeout(() => t.remove(), 3000);
};

function updateUI() {
  // Обновление дат
  els.currentDateText.textContent = formatDateShort(currentDate);
  els.sidebarDateText.innerHTML = formatDateLong(currentDate).replace(/^[а-я]+ /i, match => match.charAt(0).toUpperCase() + match.slice(1) + '<br>');
  
  let list = lessons.filter(l => l.date === currentDate);
  if (currentFilter === 'pending') list = list.filter(l => !l.done);
  if (currentFilter === 'done') list = list.filter(l => l.done);
  list.sort((a,b) => a.time.localeCompare(b.time));
  
  els.lessonsList.innerHTML = '';
  if (list.length === 0) {
    els.lessonsList.appendChild(els.emptyState);
    els.emptyState.style.display = 'block';
  } else {
    els.emptyState.style.display = 'none';
    list.forEach(l => {
      const card = document.createElement('div');
      card.className = `lesson-card ${l.done ? 'done' : ''}`;
      card.innerHTML = `
        <div class="lesson-time-box">${l.time}<br>${getEndTime(l.time)}</div>
        <div class="lesson-info">
          <div class="lesson-name">${escapeHtml(l.name)}</div>
          <div class="lesson-meta">
            ${l.room ? `<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> ${escapeHtml(l.room)}</span>` : ''}
            ${l.teacher ? `<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ${escapeHtml(l.teacher)}</span>` : ''}
            ${l.note ? `<span style="width:100%; margin-top:4px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> ${escapeHtml(l.note)}</span>` : ''}
          </div>
        </div>
        <div class="lesson-actions">
          <button class="btn-toggle-done" data-id="${l.id}" data-action="toggle">
            ${l.done ? 
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Выполнено` : 
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle></svg> Отметить`}
          </button>
          <button class="btn-action" data-id="${l.id}" data-action="edit" title="Редактировать">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="btn-action btn-delete-card" data-id="${l.id}" data-action="delete" title="Удалить">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      `;
      els.lessonsList.appendChild(card);
    });
  }
  const dayLessons = lessons.filter(l => l.date === currentDate);
  const total = dayLessons.length;
  const done = dayLessons.filter(l => l.done).length;
  const pending = total - done;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const hours = total; 
  
  els.circlePath.setAttribute('stroke-dasharray', `${percent}, 100`);
  els.statPercentText.textContent = `${percent}%`;
  els.statDoneTotal.textContent = `${done} из ${total}`;
  els.statPendingCount.textContent = pending;
  els.statDoneCount.textContent = done;
  els.statHours.textContent = `${hours} ч`;
  
  const allCount = dayLessons.length;
  const pendCount = dayLessons.filter(l => !l.done).length;
  const doneCount = dayLessons.filter(l => l.done).length;
  
  document.querySelector('[data-filter="all"]').textContent = `Все (${allCount})`;
  document.querySelector('[data-filter="pending"]').textContent = `Предстоящие (${pendCount})`;
  document.querySelector('[data-filter="done"]').textContent = `Выполненные (${doneCount})`;
}

function handleAdd(e) {
  e.preventDefault();
  const data = {
    name: els.addName.value.trim(),
    date: els.addDate.value,
    time: els.addTime.value,
    room: els.addRoom.value.trim(),
    teacher: els.addTeacher.value.trim(),
    note: els.addNote.value.trim()
  };
  
  if (!data.name || !data.time) {
    if(!data.name) els.addName.classList.add('error');
    if(!data.time) els.addTime.classList.add('error');
    return;
  }
  
  if (lessons.some(l => l.date === data.date && l.time === data.time)) {
    els.addTime.classList.add('error');
    document.getElementById('addErrorTime').textContent = 'В это время уже есть занятие';
    return;
  }
  
  lessons.push({ id: nextId++, ...data, done: false });
  currentDate = data.date;
  closeModal(els.modalAdd);
  els.addForm.reset();
  updateUI();
  showToast('Занятие добавлено', 'success');
}

function handleEdit(e) {
  e.preventDefault();
  const id = parseInt(els.editId.value);
  const lesson = lessons.find(l => l.id === id);
  if (!lesson) return;
  
  const data = {
    name: els.editName.value.trim(),
    date: els.editDate.value,
    time: els.editTime.value,
    room: els.editRoom.value.trim(),
    teacher: els.editTeacher.value.trim(),
    note: els.editNote.value.trim()
  };
  
  if (!data.name || !data.time) {
    if(!data.name) els.editName.classList.add('error');
    if(!data.time) els.editTime.classList.add('error');
    return;
  }
  if (lessons.some(l => l.id !== id && l.date === data.date && l.time === data.time)) {
    els.editTime.classList.add('error');
    document.getElementById('editErrorTime').textContent = 'В это время уже есть занятие';
    return;
  }
  
  Object.assign(lesson, data);
  currentDate = data.date;
  closeModal(els.modalEdit);
  updateUI();
  showToast('Изменения сохранены', 'success');
}

function toggleDone(id) {
  const l = lessons.find(x => x.id === id);
  if (l) {
    l.done = !l.done;
    updateUI();
    showToast(l.done ? 'Занятие выполнено!' : 'Отметка снята', 'success');
  }
}

function confirmDelete(id) {
  deleteTargetId = id;
  const l = lessons.find(x => x.id === id);
  document.getElementById('deleteConfirmText').textContent = `Занятие «${l?.name}» будет удалено безвозвратно.`;
  els.modalDelete.classList.add('active');
}

function executeDelete() {
  if (deleteTargetId) {
    lessons = lessons.filter(l => l.id !== deleteTargetId);
    updateUI();
    closeModal(els.modalDelete);
    showToast('Занятие удалено', 'info');
    deleteTargetId = null;
  }
}

function openModal(modal) { modal.classList.add('active'); }
function closeModal(modal) { 
  modal.classList.remove('active'); 
  // Очистка ошибок
  modal.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  modal.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
}

document.getElementById('addBtn').addEventListener('click', () => {
  els.addForm.reset();
  els.addDate.value = currentDate;
  openModal(els.modalAdd);
});

document.getElementById('closeAddModal').addEventListener('click', () => closeModal(els.modalAdd));
document.getElementById('cancelAddBtn').addEventListener('click', () => closeModal(els.modalAdd));

document.getElementById('closeEditModal').addEventListener('click', () => closeModal(els.modalEdit));
document.getElementById('cancelEditBtn').addEventListener('click', () => closeModal(els.modalEdit));

document.getElementById('cancelDeleteBtn').addEventListener('click', () => closeModal(els.modalDelete));
document.getElementById('confirmDeleteBtn').addEventListener('click', executeDelete);

[els.modalAdd, els.modalEdit, els.modalDelete].forEach(m => {
  m.addEventListener('click', (e) => { if(e.target === m) closeModal(m); });
});

els.addForm.addEventListener('submit', handleAdd);
els.editForm.addEventListener('submit', handleEdit);

document.getElementById('prevDay').addEventListener('click', () => {
  const d = new Date(currentDate + 'T00:00:00');
  d.setDate(d.getDate() - 1);
  currentDate = d.toISOString().split('T')[0];
  updateUI();
});

document.getElementById('nextDay').addEventListener('click', () => {
  const d = new Date(currentDate + 'T00:00:00');
  d.setDate(d.getDate() + 1);
  currentDate = d.toISOString().split('T')[0];
  updateUI();
});

// Фильтры
document.querySelectorAll('.btn-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    updateUI();
  });
});

els.lessonsList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  
  const id = parseInt(btn.dataset.id);
  const action = btn.dataset.action;
  
  if (action === 'toggle') toggleDone(id);
  if (action === 'edit') {
      const l = lessons.find(x => x.id === id);
    if (l) {
      els.editId.value = l.id;
      els.editName.value = l.name;
      els.editDate.value = l.date;
      els.editTime.value = l.time;
      els.editRoom.value = l.room || '';
      els.editTeacher.value = l.teacher || '';
      els.editNote.value = l.note || '';
      openModal(els.modalEdit);
    }
  }
  if (action === 'delete') confirmDelete(id);
});

document.getElementById('deleteFromEditBtn').addEventListener('click', () => {
  closeModal(els.modalEdit);
  confirmDelete(parseInt(els.editId.value));
});
updateUI();