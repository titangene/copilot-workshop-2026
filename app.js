// 待辦清單資料儲存在瀏覽器的 localStorage。
const STORAGE_KEY = 'todo-list-items';
const THEME_STORAGE_KEY = 'todo-list-theme';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const remainingCount = document.getElementById('remaining-count');
const clearCompletedButton = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');
const filters = document.querySelector('.filters');
const filterButtons = document.querySelectorAll('.filter-btn');

let todos = loadTodos();
let currentFilter = 'all';
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
let hasManualTheme = savedTheme === 'light' || savedTheme === 'dark';
const colorSchemePreference = window.matchMedia('(prefers-color-scheme: dark)');

// 讀取並檢查已儲存的資料，避免損壞資料影響清單顯示。
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((todo) =>
      todo &&
      typeof todo.id === 'string' &&
      typeof todo.text === 'string' &&
      typeof todo.completed === 'boolean'
    );
  } catch (error) {
    console.warn('讀取待辦清單失敗，將以空清單開始。', error);
    return [];
  }
}

// 將目前的待辦清單存回 localStorage。
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// 依照目前資料重新繪製清單與未完成數量。
function render() {
  list.replaceChildren();

  const visibleTodos = todos.filter((todo) => {
    if (currentFilter === 'active') {
      return !todo.completed;
    }

    if (currentFilter === 'completed') {
      return todo.completed;
    }

    return true;
  });

  visibleTodos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.completed ? 'todo-item completed' : 'todo-item';
    item.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.className = 'todo-checkbox';
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', `標記「${todo.text}」為完成`);

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'btn-delete';
    deleteButton.type = 'button';
    deleteButton.textContent = '刪除';
    deleteButton.setAttribute('aria-label', `刪除「${todo.text}」`);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  emptyState.hidden = visibleTodos.length > 0;
  if (visibleTodos.length === 0) {
    const emptyMessages = {
      all: '還沒有任何待辦事項,新增一個吧!',
      active: '沒有未完成的待辦事項。',
      completed: '目前沒有已完成事項。切換至「全部」或「未完成」可查看未完成項目；項目不會因篩選而刪除。',
    };
    emptyState.textContent = emptyMessages[currentFilter];
  }

  filterButtons.forEach((button) => {
    const isSelected = button.dataset.filter === currentFilter;
    button.setAttribute('aria-pressed', String(isSelected));
  });

  clearCompletedButton.disabled = !todos.some((todo) => todo.completed);
  remainingCount.textContent = `未完成:${todos.filter((todo) => !todo.completed).length} 項`;
}

// 套用色彩主題，並更新按鈕所顯示的切換方向。
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀️ 淺色模式' : '🌙 深色模式';
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}

// 使用時間與隨機字串組成每筆待辦的識別碼。
function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  hasManualTheme = true;
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  applyTheme(nextTheme);
});

colorSchemePreference.addEventListener('change', (event) => {
  if (!hasManualTheme) {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});

applyTheme(hasManualTheme ? savedTheme : colorSchemePreference.matches ? 'dark' : 'light');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  todos.push({ id: createId(), text, completed: false });
  saveTodos();
  render();
  input.value = '';
  input.focus();
});

list.addEventListener('change', (event) => {
  if (!event.target.matches('.todo-checkbox')) {
    return;
  }

  const item = event.target.closest('.todo-item');
  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) {
    return;
  }

  todo.completed = event.target.checked;
  saveTodos();
  render();
});

list.addEventListener('click', (event) => {
  if (!event.target.matches('.btn-delete')) {
    return;
  }

  const item = event.target.closest('.todo-item');
  todos = todos.filter((todo) => todo.id !== item.dataset.id);
  saveTodos();
  render();
});

clearCompletedButton.addEventListener('click', () => {
  const completedTodos = todos.filter((todo) => todo.completed);
  if (completedTodos.length === 0) {
    return;
  }

  const confirmed = window.confirm('確定要清除所有已完成的待辦事項嗎？此操作無法復原。');
  if (!confirmed) {
    return;
  }

  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

filters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) {
    return;
  }

  currentFilter = button.dataset.filter;
  render();
});

render();
