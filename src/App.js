import './App.css';
import React, { useEffect, useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const loadTodos = () => {
  setLoading(true);
  fetch('http://localhost:5000/api/todos')
  .then(res => {
  if (!res.ok) throw new Error('Ошибка загрузки данных');
  return res.json();
  })
  .then(data => setTodos(data))
  .catch(err => setError(err.message))
  .finally(() => setLoading(false));
  }
  
  const addTodo = () => {
    if (!text.trim()) return;
    fetch('http://localhost:5000/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    })
    .then(res => res.json())
    .then(newTodo => setTodos([...todos, newTodo]));
    setText('');
  };
  
  const toggleTodo = (id) => {
    fetch(`http://localhost:5000/api/todos/${id}`, { method: 'PATCH' })
    .then(res => res.json())
    .then(updated => {
      setTodos(todos.map(t => t.id === updated.id ? updated : t));
    });
  };
  const deleteTodo = (id) => {
    fetch(`http://localhost:5000/api/todos/${id}`, { method: 'DELETE' })
    .then(res => res.json())
    .then(() => setTodos(todos.filter(t => t.id !== id)));
  };
  
  useEffect(() => {
    loadTodos();
  }, []);
  
  return (
    <div className="container">
      <h1>ToDo приложение (React + Node.js)</h1>
      {loading && <p>Загрузка...</p>}
      {error && <p className="error">Ошибка: {error}</p>}
      <div className="input-area">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Введите задачу" />
        <button onClick={addTodo}>Добавить</button>
      </div>
      <ul className="list">
        {todos.map(t => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <span onClick={() => toggleTodo(t.id)}>{t.text}</span>
            <button onClick={() => deleteTodo(t.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default App;