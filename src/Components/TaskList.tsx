import type { Task, FilterType } from '../Interfaces/types';
import TaskItem from './TaskItem';

interface Props {
  tasks: Task[];
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  totalCount: number;
  activeCount: number;
  completedCount: number;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'Tümü', value: 'all' },
  { label: 'Aktif', value: 'active' },
  { label: 'Tamamlanan', value: 'completed' },
];

export default function TaskList({
  tasks,
  filter,
  onFilterChange,
  onDelete,
  onToggle,
  onEdit,
  totalCount,
  activeCount,
  completedCount,
}: Props) {
  const counts = { all: totalCount, active: activeCount, completed: completedCount };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-green-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-green-800">📋 Görevler</h2>
        <span className="text-xs text-green-500">{activeCount} aktif görev</span>
      </div>

      <div className="flex gap-1 bg-green-50 rounded-lg p-1 mb-5">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
              filter === value
                ? 'bg-white text-green-700 shadow-sm'
                : 'text-gray-500 hover:text-green-600'
            }`}
          >
            {label}{' '}
            <span className="text-xs opacity-70">({counts[value]})</span>
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <svg
            className="w-12 h-12 mx-auto mb-3 opacity-30"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <p className="text-sm">Görev bulunamadı.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={onDelete}
              onToggle={onToggle}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
