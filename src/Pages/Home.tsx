import { useState, useEffect } from 'react';
import type { Task, FilterType } from '../Interfaces/types';
import TaskForm from '../Components/TaskForm';
import TaskList from '../Components/TaskList';
import MusicPlayer from '../Components/MusicPlayer';
import PomodoroTimer from '../Components/PomodoroTimer';
import StudyCharacters from '../Components/StudyCharacters';

const STORAGE_KEY = 'todo-tasks';

const FLOWERS = [
  { top: '4%',  left: '2%',  size: '1.8rem', anim: 'petal-float', duration: 7,  delay: '0s'    },
  { top: '9%',  left: '91%', size: '1.4rem', anim: 'petal-drift',  duration: 9,  delay: '1.2s'  },
  { top: '22%', left: '87%', size: '2.2rem', anim: 'petal-float', duration: 6,  delay: '2.4s'  },
  { top: '36%', left: '3%',  size: '1.4rem', anim: 'petal-drift',  duration: 10, delay: '0.7s'  },
  { top: '52%', left: '93%', size: '1.8rem', anim: 'petal-float', duration: 8,  delay: '1.8s'  },
  { top: '65%', left: '1%',  size: '1.2rem', anim: 'petal-drift',  duration: 11, delay: '3.1s'  },
  { top: '75%', left: '89%', size: '1.4rem', anim: 'petal-float', duration: 7,  delay: '0.4s'  },
  { top: '86%', left: '5%',  size: '1.8rem', anim: 'petal-drift',  duration: 9,  delay: '2.0s'  },
  { top: '92%', left: '87%', size: '1.2rem', anim: 'petal-float', duration: 6,  delay: '1.5s'  },
  { top: '45%', left: '95%', size: '1.4rem', anim: 'petal-drift',  duration: 10, delay: '2.8s'  },
  { top: '14%', left: '6%',  size: '1.2rem', anim: 'petal-float', duration: 8,  delay: '0.9s'  },
  { top: '60%', left: '88%', size: '1.8rem', anim: 'petal-drift',  duration: 7,  delay: '1.6s'  },
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (data: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t))
      );
      setEditingTask(null);
    } else {
      const newTask: Task = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#d8f3dc' }}>

      {/* Dönen ve dolaşan petunyalar */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {FLOWERS.map((f, i) => (
          <span
            key={i}
            className="absolute select-none"
            style={{
              top: f.top,
              left: f.left,
              fontSize: f.size,
              opacity: 0.6,
              animation: `${f.anim} ${f.duration}s ease-in-out infinite`,
              animationDelay: f.delay,
            }}
          >
            🌸
          </span>
        ))}
      </div>

      {/* Anime karakterler — büyük ekranda sol ve sağ alt */}
      <StudyCharacters />

      {/* Müzik çalar — sağ üst */}
      <div className="fixed top-4 right-4 z-50">
        <MusicPlayer />
      </div>

      {/* Ana içerik */}
      <div className="relative z-10 max-w-2xl mx-auto py-10 px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-900">🌿 Görev Yöneticisi</h1>
          <p className="text-sm text-green-600 mt-1">Lofi müzik eşliğinde odaklan</p>
        </div>

        <PomodoroTimer />

        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />
        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onFilterChange={setFilter}
          onDelete={(id) => setTasks((prev) => prev.filter((t) => t.id !== id))}
          onToggle={(id) =>
            setTasks((prev) =>
              prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
            )
          }
          onEdit={setEditingTask}
          totalCount={tasks.length}
          activeCount={tasks.filter((t) => !t.completed).length}
          completedCount={tasks.filter((t) => t.completed).length}
        />
      </div>
    </div>
  );
}
