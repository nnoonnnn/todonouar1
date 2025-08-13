import React, { useState, useMemo, useCallback } from 'react';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import BulkActions from './components/BulkActions';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Save to localStorage
  React.useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
      if (filter === 'active') return !todo.completed && matchesSearch;
      if (filter === 'completed') return todo.completed && matchesSearch;
      return matchesSearch;
    });
  }, [todos, filter, searchTerm]);

  const activeCount = useMemo(() => todos.filter(t => !t.completed).length, [todos]);

  const addTodo = useCallback(() => {
    const text = inputValue.trim();
    if (!text) return;
    setTodos(prev => [...prev, { id: Date.now(), text, completed: false }]);
    setInputValue('');
  }, [inputValue]);

  const toggleComplete = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const editTodo = useCallback((id, text) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const completeAll = useCallback(() => {
    setTodos(prev => prev.map(t => ({ ...t, completed: true })));
    alert('All todos marked as completed!');
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
    alert('All completed todos cleared!');
  }, []);

  return (
    <div className={`todo5-container ${darkMode ? 'dark' : ''}`}>
      <h1>Todo App</h1>

      <div className="mode-toggle">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <input
        className="search-input"
        placeholder="Search todos..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <div className="input-section">
        <input
          placeholder="Add a new todo..."
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <FilterBar filter={filter} setFilter={setFilter} />
      <BulkActions activeCount={activeCount} completeAll={completeAll} clearCompleted={clearCompleted} />

      <TodoList
        todos={todos}
        filteredTodos={filteredTodos}
        setTodos={setTodos}
        toggleComplete={toggleComplete}
        editTodo={editTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
