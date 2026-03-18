import { Calendar, Trash2, Edit2, CheckCircle, Clock } from 'lucide-react';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'Pending' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: string;
}

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (id: string, newStatus: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export default function TaskCard({ task, onUpdateStatus, onDelete, onEdit }: TaskCardProps) {
  const isCompleted = task.status === 'Completed';

  const priorityColors = {
    Low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    High: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <div className={`p-5 rounded-2xl border transition-all duration-300 ${isCompleted ? 'bg-gray-50 dark:bg-slate-800/50 border-transparent opacity-75' : 'bg-[var(--surface)] border-[var(--border)] shadow-[var(--box-shadow-soft)] hover:shadow-[var(--box-shadow-hover)] hover:-translate-y-1'}`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onUpdateStatus(task._id, isCompleted ? 'Pending' : 'Completed')}
            className={`transition-colors flex-shrink-0 ${isCompleted ? 'text-green-500' : 'text-gray-300 hover:text-[var(--primary)]'}`}
          >
            {isCompleted ? <CheckCircle size={24} className="fill-green-100" /> : <div className="w-6 h-6 rounded-full border-2 border-current" />}
          </button>
          <h3 className={`text-lg font-semibold ${isCompleted ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-main)]'}`}>
            {task.title}
          </h3>
        </div>
        <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      
      {task.description && (
        <p className={`text-sm mb-4 pl-9 line-clamp-2 ${isCompleted ? 'text-[var(--text-muted)]' : 'text-gray-600 dark:text-gray-400'}`}>
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between pl-9 mt-4 pt-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] font-medium">
          {task.dueDate ? (
            <>
              <Calendar size={16} />
              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
            </>
          ) : (
             <>
               <Clock size={16} />
               <span>No due date</span>
             </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => onEdit(task)} className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
            <Edit2 size={16} />
          </button>
          <button onClick={() => onDelete(task._id)} className="p-2 text-[var(--text-muted)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
