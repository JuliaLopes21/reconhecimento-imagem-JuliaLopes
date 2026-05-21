/**
 * To-Do App — app.js
 * Vanilla JS | LocalStorage persistence | Auth + Dashboard
 */

// ─────────────────────────────────────────────
// DATABASE (LocalStorage simulation of db.json)
// ─────────────────────────────────────────────

const DB_USERS = 'users';
const DB_TODOS = 'todos';
const DB_CURRENT = 'currentUser';

function initDB() {
  if (!localStorage.getItem(DB_USERS)) localStorage.setItem(DB_USERS, JSON.stringify([]));
  if (!localStorage.getItem(DB_TODOS)) localStorage.setItem(DB_TODOS, JSON.stringify([]));
}

function getUsers()  { return JSON.parse(localStorage.getItem(DB_USERS))  || []; }
function getTodos()  { return JSON.parse(localStorage.getItem(DB_TODOS))  || []; }

function saveUsers(users) { localStorage.setItem(DB_USERS, JSON.stringify(users)); }
function saveTodos(todos) { localStorage.setItem(DB_TODOS, JSON.stringify(todos)); }

function getCurrentUser() {
  const raw = localStorage.getItem(DB_CURRENT);
  return raw ? JSON.parse(raw) : null;
}
function setCurrentUser(user) { localStorage.setItem(DB_CURRENT, JSON.stringify(user)); }
function clearCurrentUser()   { localStorage.removeItem(DB_CURRENT); }

// ─────────────────────────────────────────────
// DOM REFERENCES
// ─────────────────────────────────────────────

const $ = id => document.getElementById(id);

// Wrappers
const authWrapper = $('auth-wrapper');
const appWrapper  = $('app-wrapper');
const loginView   = $('login-view');
const registerView = $('register-view');

// Login
const loginForm      = $('login-form');
const loginEmail     = $('login-email');
const loginPassword  = $('login-password');
const loginAlert     = $('login-alert');
const loginEmailErr  = $('login-email-err');
const loginPwdErr    = $('login-password-err');

// Register
const registerForm   = $('register-form');
const regName        = $('reg-name');
const regEmail       = $('reg-email');
const regPassword    = $('reg-password');
const registerAlert  = $('register-alert');
const registerSuccess = $('register-success');
const regNameErr     = $('reg-name-err');
const regEmailErr    = $('reg-email-err');
const regPwdErr      = $('reg-password-err');

// Dashboard
const userGreeting   = $('user-greeting');
const userAvatar     = $('user-avatar');
const logoutBtn      = $('logout-btn');

// Todo form
const todoForm       = $('todo-form');
const todoTitle      = $('todo-title');
const todoType       = $('todo-type');
const todoDesc       = $('todo-desc');
const todoFormAlert  = $('todo-form-alert');
const todoTitleErr   = $('todo-title-err');
const todoList       = $('todo-list');
const todoCount      = $('todo-count');

// Nav buttons
$('go-register').addEventListener('click', () => navigate('register'));
$('go-login').addEventListener('click',    () => navigate('login'));

// ─────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────

function navigate(view) {
  authWrapper.classList.add('hidden');
  appWrapper.classList.add('hidden');
  loginView.classList.add('hidden');
  registerView.classList.add('hidden');
  resetAllErrors();

  if (view === 'login') {
    authWrapper.classList.remove('hidden');
    loginView.classList.remove('hidden');
    document.title = 'To-Do App | Login';
  } else if (view === 'register') {
    authWrapper.classList.remove('hidden');
    registerView.classList.remove('hidden');
    document.title = 'To-Do App | Cadastro';
  } else if (view === 'app') {
    appWrapper.classList.remove('hidden');
    document.title = 'To-Do App | Tarefas';
    const user = getCurrentUser();
    if (user) {
      const firstName = user.name.split(' ')[0];
      userGreeting.textContent = firstName;
      userAvatar.textContent = firstName.charAt(0).toUpperCase();
    }
    renderTodos();
  }
}

// ─────────────────────────────────────────────
// VALIDATION HELPERS
// ─────────────────────────────────────────────

function resetAllErrors() {
  document.querySelectorAll('.inline-error').forEach(el => el.classList.remove('visible'));
  document.querySelectorAll('.alert-box').forEach(el => { el.classList.remove('visible'); el.textContent = ''; });
  document.querySelectorAll('input, textarea, select').forEach(el => el.classList.remove('error-field'));
}

function showFieldError(inputEl, errEl, message) {
  errEl.textContent = message;
  errEl.classList.add('visible');
  inputEl.classList.add('error-field');
}

function showAlert(alertEl, message) {
  alertEl.textContent = message;
  alertEl.classList.add('visible');
}

function clearFieldError(inputEl, errEl) {
  errEl.classList.remove('visible');
  inputEl.classList.remove('error-field');
}

// Live field clearing
[loginEmail, loginPassword, regName, regEmail, regPassword, todoTitle].forEach(el => {
  if (!el) return;
  el.addEventListener('input', () => {
    el.classList.remove('error-field');
    const errId = el.id.replace('login-', 'login-').replace('reg-', 'reg-') + '-err';
    const errEl = document.getElementById(errId);
    if (errEl) errEl.classList.remove('visible');
  });
});

// ─────────────────────────────────────────────
// AUTH — LOGIN
// ─────────────────────────────────────────────

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  resetAllErrors();

  const email    = loginEmail.value.trim();
  const password = loginPassword.value.trim();
  let valid = true;

  if (!email)    { showFieldError(loginEmail, loginEmailErr, 'E-mail é obrigatório');  valid = false; }
  if (!password) { showFieldError(loginPassword, loginPwdErr, 'Senha é obrigatória'); valid = false; }
  if (!valid) return;

  const users = getUsers();
  const user  = users.find(u => u.email === email);

  if (!user) {
    showAlert(loginAlert, '❌ E-mail não cadastrado. Verifique ou crie uma conta.');
    return;
  }
  if (user.password !== password) {
    showAlert(loginAlert, '❌ Senha incorreta. Tente novamente.');
    return;
  }

  setCurrentUser({ id: user.id, name: user.name, email: user.email });
  loginForm.reset();
  navigate('app');
});

// ─────────────────────────────────────────────
// AUTH — REGISTER
// ─────────────────────────────────────────────

registerForm.addEventListener('submit', e => {
  e.preventDefault();
  resetAllErrors();

  const name     = regName.value.trim();
  const email    = regEmail.value.trim();
  const password = regPassword.value.trim();
  let valid = true;

  if (!name)     { showFieldError(regName, regNameErr, 'Nome é obrigatório');         valid = false; }
  if (!email)    { showFieldError(regEmail, regEmailErr, 'E-mail é obrigatório');     valid = false; }
  if (!password) { showFieldError(regPassword, regPwdErr, 'Senha é obrigatória');    valid = false; }
  if (password && password.length < 6) { showFieldError(regPassword, regPwdErr, 'A senha deve ter no mínimo 6 caracteres'); valid = false; }
  if (!valid) return;

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    showAlert(registerAlert, '❌ Este e-mail já está cadastrado.');
    return;
  }

  const newUser = { id: Date.now().toString(), name, email, password };
  users.push(newUser);
  saveUsers(users);

  registerForm.reset();
  showAlert(registerSuccess, '✅ Conta criada com sucesso! Redirecionando para o login...');
  setTimeout(() => {
    navigate('login');
    loginEmail.value = email;
  }, 2000);
});

// ─────────────────────────────────────────────
// AUTH — LOGOUT
// ─────────────────────────────────────────────

logoutBtn.addEventListener('click', () => {
  clearCurrentUser();
  navigate('login');
});

// ─────────────────────────────────────────────
// TODOS — CRUD
// ─────────────────────────────────────────────

todoForm.addEventListener('submit', e => {
  e.preventDefault();
  resetAllErrors();

  const title = todoTitle.value.trim();
  const type  = todoType.value;
  const desc  = todoDesc.value.trim();

  if (!title) {
    showFieldError(todoTitle, todoTitleErr, 'Título é obrigatório');
    return;
  }

  const user = getCurrentUser();
  if (!user) { navigate('login'); return; }

  const todos = getTodos();
  const newTodo = {
    id:          Date.now().toString(),
    userId:      user.email,
    title,
    type,
    description: desc,
    done:        false,
    createdAt:   new Date().toISOString()
  };

  todos.push(newTodo);
  saveTodos(todos);

  todoForm.reset();
  renderTodos();
});

function completeTodo(id) {
  const todos = getTodos();
  const idx = todos.findIndex(t => t.id === id);
  if (idx === -1) return;
  todos[idx].done = true;
  saveTodos(todos);
  renderTodos();
}

function deleteTodo(id) {
  const todos = getTodos().filter(t => t.id !== id);
  saveTodos(todos);
  renderTodos();
}

// ─────────────────────────────────────────────
// TODOS — RENDER
// ─────────────────────────────────────────────

function badgeClass(type) {
  const map = { Trabalho: 'badge-trabalho', Pessoal: 'badge-pessoal', Estudos: 'badge-estudos' };
  return map[type] || 'badge-trabalho';
}

function typeIcon(type) {
  const map = { Trabalho: '💼', Pessoal: '🏠', Estudos: '📚' };
  return map[type] || '📌';
}

function renderTodos() {
  const user = getCurrentUser();
  if (!user) return;

  const allTodos  = getTodos();
  const userTodos = allTodos.filter(t => t.userId === user.email);

  // Sort: pending first, done last
  const pending   = userTodos.filter(t => !t.done);
  const done      = userTodos.filter(t =>  t.done);
  const sorted    = [...pending, ...done];

  const pendingCount = pending.length;
  const totalCount   = sorted.length;
  todoCount.textContent = totalCount === 0 ? '' : `${pendingCount} pendente${pendingCount !== 1 ? 's' : ''} de ${totalCount}`;

  if (sorted.length === 0) {
    todoList.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-slate-500">
        <svg class="w-12 h-12 mb-3 opacity-30" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <p class="text-sm">Nenhuma tarefa cadastrada ainda.</p>
        <p class="text-xs mt-1 opacity-60">Adicione sua primeira tarefa acima 👆</p>
      </div>`;
    return;
  }

  todoList.innerHTML = sorted.map(todo => `
    <div class="todo-card glass rounded-xl p-4 flex items-start gap-4 ${todo.done ? 'done-card' : ''}" data-id="${todo.id}">
      <div class="flex-1 min-w-0">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class="badge ${badgeClass(todo.type)}">${typeIcon(todo.type)} ${todo.type}</span>
          ${todo.done ? '<span class="badge" style="background:rgba(148,163,184,0.15);color:#64748b;border:1px solid rgba(148,163,184,0.2)">✓ Concluída</span>' : ''}
        </div>
        <p class="todo-title text-white font-medium text-sm leading-snug truncate">${escapeHtml(todo.title)}</p>
        ${todo.description ? `<p class="text-slate-400 text-xs mt-1 leading-relaxed">${escapeHtml(todo.description)}</p>` : ''}
      </div>
      <div class="flex flex-col gap-2 shrink-0">
        ${!todo.done ? `<button type="button" class="btn-complete" onclick="completeTodo('${todo.id}')">Concluir</button>` : ''}
        <button type="button" class="btn-delete" onclick="deleteTodo('${todo.id}')">Remover</button>
      </div>
    </div>
  `).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ─────────────────────────────────────────────
// BOOT
// ─────────────────────────────────────────────

function boot() {
  initDB();
  const user = getCurrentUser();
  navigate(user ? 'app' : 'login');
}

document.addEventListener('DOMContentLoaded', boot);
