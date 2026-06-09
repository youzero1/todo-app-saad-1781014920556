import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);

  function handleEdit() {
    setEditing(true);
    setEditValue(todo.text);
  }

  function handleSave() {
    if (editValue.trim()) {
      onEdit(todo.id, editValue);
    }
    setEditing(false);
  }

  function handleCancel() {
    setEditValue(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li className="group flex items-center gap-3 bg-surface-2 rounded-xl px-4 py-3 hover:bg-surface-3 transition">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition',
          todo.completed
            ? 'bg-primary border-primary'
            : 'border-text-muted hover:border-primary'
        )}
      >
        {todo.completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </button>

      {/* Text / Edit */}
      {editing ? (
        <input
          autoFocus
          value={editValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-surface-3 text-text rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary"
        />
      ) : (
        <span
          className={clsx(
            'flex-1 text-sm',
            todo.completed ? 'line-through text-text-muted' : 'text-text'
          )}
        >
          {todo.text}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-primary hover:bg-primary/20 transition"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={handleCancel}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-text-muted hover:bg-white/10 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleEdit}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-text-muted hover:text-primary hover:bg-primary/10 opacity-0 group-hover:opacity-100 transition"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-text-muted hover:text-danger hover:bg-danger/10 opacity-0 group-hover:opacity-100 transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
