const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/todos';

// 할일 목록 조회
export const fetchTodos = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}`);
    if (!response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const error = await response.json();
        throw new Error(error.error || '할일 목록을 불러오는데 실패했습니다.');
      } else {
        throw new Error(`서버 오류: ${response.status} ${response.statusText}`);
      }
    }
    return await response.json();
  } catch (error) {
    console.error('할일 조회 오류:', error);
    throw error;
  }
};

// 할일 생성
export const createTodo = async (todoData) => {
  try {
    const response = await fetch(`${API_BASE_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    if (!response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const error = await response.json();
        throw new Error(error.error || '할일 생성에 실패했습니다.');
      } else {
        throw new Error(`서버 오류: ${response.status} ${response.statusText}`);
      }
    }
    return await response.json();
  } catch (error) {
    console.error('할일 생성 오류:', error);
    throw error;
  }
};

// 할일 수정
export const updateTodo = async (id, todoData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    if (!response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const error = await response.json();
        throw new Error(error.error || '할일 수정에 실패했습니다.');
      } else {
        throw new Error(`서버 오류: ${response.status} ${response.statusText}`);
      }
    }
    return await response.json();
  } catch (error) {
    console.error('할일 수정 오류:', error);
    throw error;
  }
};

// 할일 삭제
export const deleteTodo = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const error = await response.json();
        throw new Error(error.error || '할일 삭제에 실패했습니다.');
      } else {
        throw new Error(`서버 오류: ${response.status} ${response.statusText}`);
      }
    }
    return await response.json();
  } catch (error) {
    console.error('할일 삭제 오류:', error);
    throw error;
  }
};

