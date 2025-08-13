import React, { useState, memo } from 'react';

const TodoItem = ({ todo, toggleComplete, deleteTodo, editTodo, innerRef, draggableProps, dragHandleProps }) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const saveEdit = () => {
    const trimmed = text.trim();
    if (!trimmed) return setEditing(false);
    editTodo(todo.id, trimmed);
    setEditing(false);
  };

  return (
    <li
      ref={innerRef}
      {...draggableProps}
      {...dragHandleProps}
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
    >
      {editing ? (
        <>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && saveEdit()}
          />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <span onClick={() => toggleComplete(todo.id)} onDoubleClick={() => setEditing(true)}>
            {todo.text}
          </span>
          <div className="actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
};

export default memo(TodoItem);
