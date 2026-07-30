document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  // Load from local storage or empty array
  let todos = JSON.parse(localStorage.getItem('simple_todos')) || [];

  // Initial render
  renderTodos();

  // Handle form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    
    if (text !== '') {
      addTodo(text);
      input.value = '';
      input.focus();
    }
  });

  function addTodo(text) {
    const todo = {
      id: Date.now().toString(),
      text: text,
      completed: false
    };
    
    todos.push(todo);
    saveAndRender();
  }

  function toggleTodo(id) {
    todos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    saveAndRender();
  }

  function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveAndRender();
  }

  function saveAndRender() {
    localStorage.setItem('simple_todos', JSON.stringify(todos));
    renderTodos();
  }

  function renderTodos() {
    list.innerHTML = '';
    
    if (todos.length === 0) {
      list.innerHTML = '<li class="empty-message">No tasks yet. Add one above!</li>';
      return;
    }

    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      
      // Checkbox
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'todo-checkbox';
      checkbox.checked = todo.completed;
      checkbox.addEventListener('change', () => toggleTodo(todo.id));
      
      // Text
      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = todo.text;
      
      // Delete button
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn-delete';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
      
      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(deleteBtn);
      
      list.appendChild(li);
    });
  }
});
