import { useState, useEffect } from 'react';
import type { Task } from '../Interfaces/types';

interface Props {
  onSubmit: (data: Omit<Task, 'id' | 'createdAt'>) => void;
  editingTask: Task | null;
  onCancelEdit: () => void;
}

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      completed: editingTask?.completed ?? false,
    });
    setTitle('');
    setDescription('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-green-200 p-6 mb-6"
    >
      <h2 className="text-lg font-semibold text-green-800 mb-4">
        {editingTask ? '✏️ Görevi Düzenle' : '✨ Yeni Görev Ekle'}
      </h2>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Görev başlığı *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm text-gray-700 placeholder-gray-400"
        />
        <textarea
          placeholder="Açıklama (isteğe bağlı)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-4 py-2.5 rounded-lg border border-green-200 bg-green-50/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm text-gray-700 placeholder-gray-400 resize-none"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition-colors text-sm cursor-pointer"
          >
            {editingTask ? 'Güncelle' : 'Görev Ekle'}
          </button>
          {editingTask && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2.5 rounded-lg border border-green-200 text-green-700 hover:bg-green-50 transition-colors text-sm cursor-pointer"
            >
              İptal
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
