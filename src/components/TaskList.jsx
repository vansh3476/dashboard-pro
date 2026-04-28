import { useState } from 'react';
import Icon from './Icon.jsx';

export default function TaskList({ tasks: initial = [] }) {
  const [tasks, setTasks] = useState(initial);

  const toggle = (id) =>
    setTasks((t) =>
      t.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );

  return (
    <section className="bg-bg-panel rounded-xl shadow-card p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-baseline gap-3">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-gray-300">
            TASKS ({tasks.length})
          </h3>
          <span className="text-xs text-gray-500">Today</span>
        </div>
        <button className="text-gray-400 hover:text-white" aria-label="settings">
          <Icon name="settings" className="w-4 h-4" />
        </button>
      </div>

      <ul className="mt-5 divide-y divide-white/5">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center gap-4 py-4"
          >
            <button
              onClick={() => toggle(task.id)}
              className={`w-5 h-5 rounded shrink-0 flex items-center justify-center border transition-colors ${
                task.completed
                  ? 'bg-brand-pink border-brand-pink'
                  : 'border-gray-500 hover:border-gray-300'
              }`}
              aria-label={task.completed ? 'mark incomplete' : 'mark complete'}
            >
              {task.completed && (
                <svg
                  viewBox="0 0 24 24"
                  className="w-3 h-3 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 5 5L20 7" />
                </svg>
              )}
            </button>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-200">{task.title}</p>
              <p className="mt-1 text-xs text-gray-500 leading-relaxed line-clamp-2">
                {task.description}
              </p>
            </div>
            <button
              className="text-gray-500 hover:text-white shrink-0 ml-2"
              aria-label="edit"
            >
              <Icon name="edit" className="w-4 h-4" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
