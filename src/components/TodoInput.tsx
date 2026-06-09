import { useState } from 'react';
import { Plus } from 'lucide-react';

type TodoInputProps = {
  onAdd: (text: string) => void;
};

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value);
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        placeholder="Add a new todo..."
        className="flex-1 bg-surface-2 text-text placeholder-text-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="w-11 h-11 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition shrink-0"
      >
        <Plus className="w-5 h-5 text-white" />
      </button>
    </form>
  );
}
