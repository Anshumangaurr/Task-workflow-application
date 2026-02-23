import React from 'react';

interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    priority: string;
    dueDate?: string;
}

interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: number) => void;
    onStatusChange: (id: number, status: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
    const priorityColors: Record<string, string> = {
        low: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        medium: 'bg-amber-50 text-amber-600 border-amber-100',
        high: 'bg-rose-50 text-rose-600 border-rose-100',
    };

    const statusColors: Record<string, string> = {
        todo: 'bg-slate-100 text-slate-600',
        'in-progress': 'bg-indigo-50 text-indigo-600',
        done: 'bg-emerald-50 text-emerald-600',
    };

    return (
        <div className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 task-card-hover">
            <div className="flex justify-between items-start mb-4">
                <div className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full font-black border ${priorityColors[task.priority] || 'bg-slate-50 border-slate-100'}`}>
                    {task.priority} Priority
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                </div>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors leading-snug">
                {task.title}
            </h3>

            <p className="text-sm text-slate-500 line-clamp-2 mb-6 min-h-[40px] leading-relaxed">
                {task.description || 'No additional details provided for this task.'}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task.id, e.target.value)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl border-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors ${statusColors[task.status] || 'bg-slate-50'}`}
                >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Completed</option>
                </select>

                {task.dueDate && (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                )}
            </div>
        </div>
    );
};
