import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import TodoStats from '@/components/TodoStats';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    todos,
    activeCount,
    completedCount,
    totalCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
  } = useTodos();

  return (
    <div className="min-h-screen bg-[#13131f] flex flex-col items-center px-4 py-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <CheckSquare className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-text">
          My <span className="text-primary">Todos</span>
        </h1>
      </div>

      {/* Card */}
      <div className="w-full max-w-lg bg-surface rounded-2xl shadow-2xl overflow-hidden">
        {/* Input */}
        <div className="p-6 border-b border-white/5">
          <TodoInput onAdd={addTodo} />
        </div>

        {/* Filter Tabs */}
        <div className="px-6 pt-4">
          <TodoFilter filter={filter} onFilterChange={setFilter} />
        </div>

        {/* List */}
        <div className="px-6 pb-2">
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>

        {/* Stats / Footer */}
        <div className="px-6 pb-6 pt-2">
          <TodoStats
            activeCount={activeCount}
            completedCount={completedCount}
            totalCount={totalCount}
            onClearCompleted={clearCompleted}
          />
        </div>
      </div>

      <p className="mt-8 text-text-muted text-sm">
        Todos are saved locally in your browser.
      </p>
    </div>
  );
}
