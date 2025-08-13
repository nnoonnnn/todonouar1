import React, { memo } from 'react';
import TodoItem from './TodoItem';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const TodoList = ({ todos, toggleComplete, deleteTodo, editTodo, setTodos }) => {

  const handleDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return; // dropped outside
    if (source.index === destination.index) return;

    const newTodos = Array.from(todos);
    const [moved] = newTodos.splice(source.index, 1);
    newTodos.splice(destination.index, 0, moved);
    setTodos(newTodos);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="todo-list">
        {(provided) => (
          <ul {...provided.droppableProps} ref={provided.innerRef}>
            {todos.map((todo, index) => (
              <Draggable key={todo.id} draggableId={todo.id.toString()} index={index}>
                {(provided, snapshot) => (
                  <TodoItem
                    todo={todo}
                    toggleComplete={toggleComplete}
                    deleteTodo={deleteTodo}
                    editTodo={editTodo}
                    innerRef={provided.innerRef}
                    draggableProps={provided.draggableProps}
                    dragHandleProps={provided.dragHandleProps}
                    isDragging={snapshot.isDragging}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default memo(TodoList);
