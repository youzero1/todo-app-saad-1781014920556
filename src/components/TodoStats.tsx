type TodoStatsProps = {
  activeCount: number;
  completedCount: number;
  totalCount: number;
  onClearCompleted: () => void;
};

export default function TodoStats({
  activeCount,
  completedCount,
  totalCount,
  onClearCompleted,
}: TodoStatsProps) {
  return (
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5 text-sm text-text-muted">
      <span>
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>
      <span>
        {completedCount}/{totalCount} done
      </span>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-danger hover:text-red-400 transition text-xs font-medium"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
