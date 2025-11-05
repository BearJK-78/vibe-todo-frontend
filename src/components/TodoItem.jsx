import { useState } from 'react';
import { updateTodo, deleteTodo } from '../utils/api';

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleComplete = async () => {
    setIsLoading(true);
    try {
      const updatedTodo = await updateTodo(todo._id, {
        title: todo.title,
        description: todo.description || '',
        completed: !todo.completed,
      });
      onUpdate(updatedTodo);
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  const handleSave = async () => {
    if (!editTitle.trim()) {
      alert('제목은 필수 항목입니다.');
      return;
    }

    setIsLoading(true);
    try {
      const updatedTodo = await updateTodo(todo._id, {
        title: editTitle,
        description: editDescription,
        completed: todo.completed,
      });
      onUpdate(updatedTodo);
      setIsEditing(false);
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
  };

  const handleDelete = async () => {
    if (!confirm('정말 이 할일을 삭제하시겠습니까?')) {
      return;
    }

    setIsLoading(true);
    try {
      await deleteTodo(todo._id);
      onDelete(todo._id);
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <div className="todo-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="할일 제목"
            className="todo-edit-title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="설명 (선택사항)"
            className="todo-edit-description"
          />
          <div className="todo-actions">
            <button onClick={handleSave} disabled={isLoading} className="btn-save">
              저장
            </button>
            <button onClick={handleCancel} disabled={isLoading} className="btn-cancel">
              취소
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggleComplete}
          disabled={isLoading}
          className="todo-checkbox"
        />
        <div className="todo-text">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.description && <p className="todo-description">{todo.description}</p>}
        </div>
      </div>
      <div className="todo-actions">
        <button onClick={handleEdit} disabled={isLoading} className="btn-edit">
          수정
        </button>
        <button onClick={handleDelete} disabled={isLoading} className="btn-delete">
          삭제
        </button>
      </div>
    </div>
  );
}

export default TodoItem;

