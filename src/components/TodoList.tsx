'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { TodoItem } from './TodoItem';
import { Plus, Trash2 } from 'lucide-react';

export function TodoList() {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo, clearCompleted } = useTodos();
  const [newTodoText, setNewTodoText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      addTodo(newTodoText.trim());
      setNewTodoText('');
    }
  };

  const completedCount = todos.filter(t => t.completed).length;
  const pendingTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-text-primary">Quick Tasks</h2>
        {completedCount > 0 && (
          <button
            onClick={clearCompleted}
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-tag-red transition-colors"
          >
            <Trash2 size={12} />
            Clear done
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mb-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newTodoText}
            onChange={e => setNewTodoText(e.target.value)}
            placeholder="Add a task..."
            className="flex-1 bg-bg-primary border border-border rounded px-3 py-1.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={!newTodoText.trim()}
            className="p-1.5 bg-accent text-white rounded hover:bg-accent-muted disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={16} />
          </button>
        </div>
      </form>

      <div className="flex-1 overflow-y-auto">
        {pendingTodos.length === 0 && completedTodos.length === 0 && (
          <p className="text-sm text-text-secondary/50 text-center py-4">
            No tasks yet
          </p>
        )}

        {pendingTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
        ))}

        {completedTodos.length > 0 && pendingTodos.length > 0 && (
          <div className="border-t border-border my-2" />
        )}

        {completedTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
}
