import { useState, useEffect } from 'react';
import { fetchTodos, createTodo } from './utils/api';
import TodoItem from './components/TodoItem';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // 할일 목록 불러오기
  const loadTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      setError('할일 목록을 불러오는데 실패했습니다.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // 할일 추가
  const handleCreateTodo = async (e) => {
    e.preventDefault();
    
    if (!newTitle.trim()) {
      alert('제목은 필수 항목입니다.');
      return;
    }

    setIsCreating(true);
    try {
      const newTodo = await createTodo({
        title: newTitle,
        description: newDescription,
        completed: false,
      });
      setTodos([newTodo, ...todos]);
      setNewTitle('');
      setNewDescription('');
    } catch (error) {
      alert(error.message);
    } finally {
      setIsCreating(false);
    }
  };

  // 할일 업데이트
  const handleUpdateTodo = (updatedTodo) => {
    setTodos(todos.map((todo) => (todo._id === updatedTodo._id ? updatedTodo : todo)));
  };

  // 할일 삭제
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo._id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>할일 관리</h1>
          <p>당신의 할일을 관리하고 완료하세요</p>
        </header>

        <div className="todo-form-section">
          <h2>새 할일 추가</h2>
          <form onSubmit={handleCreateTodo} className="todo-form">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="할일 제목 *"
              className="todo-input-title"
              disabled={isCreating}
            />
            <textarea
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="설명 (선택사항)"
              className="todo-input-description"
              disabled={isCreating}
            />
            <button type="submit" disabled={isCreating || !newTitle.trim()} className="btn-add">
              {isCreating ? '추가 중...' : '추가'}
            </button>
          </form>
        </div>

        <div className="todo-list-section">
          <h2>할일 목록 ({todos.length})</h2>
          
          {loading && <div className="loading">로딩 중...</div>}
          
          {error && <div className="error">{error}</div>}
          
          {!loading && !error && todos.length === 0 && (
            <div className="empty-state">할일이 없습니다. 새로운 할일을 추가해보세요!</div>
          )}
          
          {!loading && !error && todos.length > 0 && (
            <div className="todo-list">
              {todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onUpdate={handleUpdateTodo}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
