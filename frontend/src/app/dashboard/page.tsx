'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { fetcher } from '@/lib/api';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { TaskCard } from '@/components/TaskCard';

interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    priority: string;
    dueDate?: string;
}

export default function DashboardPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [error, setError] = useState('');

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('todo');
    const [priority, setPriority] = useState('medium');

    const fetchTasks = useCallback(async () => {
        setError('');
        try {
            const data = await fetcher(`/tasks${search ? `?search=${search}` : ''}`);
            setTasks(data);
        } catch (err: any) {
            console.error(err);
            setError('Connection failed. Please ensure the backend server is running and try again.');
        } finally {
            setLoading(false);
        }
    }, [search]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingTask) {
                await fetcher(`/tasks/${editingTask.id}`, {
                    method: 'PUT',
                    body: JSON.stringify({ title, description, status, priority }),
                });
            } else {
                await fetcher('/tasks', {
                    method: 'POST',
                    body: JSON.stringify({ title, description, status, priority }),
                });
            }
            setIsModalOpen(false);
            fetchTasks();
            resetForm();
        } catch (err: any) {
            console.error(err);
            alert(err.message);
        }
    };

    const setIsModalOpen = (open: boolean) => {
        setShowModal(open);
        if (!open) resetForm();
    };

    const resetForm = () => {
        setEditingTask(null);
        setTitle('');
        setDescription('');
        setStatus('todo');
        setPriority('medium');
    };

    const handleEdit = (task: Task) => {
        setEditingTask(task);
        setTitle(task.title);
        setDescription(task.description || '');
        setStatus(task.status);
        setPriority(task.priority);
        setShowModal(true);
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
            try {
                await fetcher(`/tasks/${id}`, { method: 'DELETE' });
                fetchTasks();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleStatusChange = async (id: number, newStatus: string) => {
        try {
            const task = tasks.find(t => t.id === id);
            if (!task) return;
            await fetcher(`/tasks/${id}`, {
                method: 'PUT',
                body: JSON.stringify({ ...task, status: newStatus }),
            });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">My Workspace</h1>
                    <p className="text-slate-500 font-medium">You have <span className="text-indigo-600 font-bold">{tasks.length}</span> active tasks today.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="shadow-xl px-8 shadow-indigo-100">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                    New Project
                </Button>
            </div>

            <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-2 max-w-2xl">
                <div className="relative flex-1">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input
                        placeholder="Search through your tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                    />
                </div>
                <select className="h-12 px-4 rounded-xl bg-slate-50 text-xs font-bold text-slate-500 border-none outline-none">
                    <option>All Projects</option>
                    <option>Personal</option>
                    <option>Work</option>
                </select>
            </div>

            {error && (
                <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl animate-in">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-100 flex-shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-rose-900 underline decoration-rose-200 underline-offset-4 mb-1">Backend Connection Issue</h3>
                            <p className="text-sm text-rose-600 font-medium">{error}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => fetchTasks()} className="ml-auto border-rose-200 text-rose-600 hover:bg-rose-50">
                            Retry
                        </Button>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-48 bg-slate-100 animate-pulse rounded-2xl"></div>
                    ))}
                </div>
            ) : tasks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-center animate-in">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                        <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 mb-2">No tasks yet</h2>
                    <p className="text-slate-400 font-medium mb-8 max-w-xs">Start your project by creating your first task using the button above.</p>
                    <Button variant="outline" onClick={() => setIsModalOpen(true)}>Create First Task</Button>
                </div>
            )}

            {/* Modern Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in">
                    <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-xl overflow-hidden transform transition-all">
                        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">{editingTask ? 'Edit Perspective' : 'Launch New Task'}</h2>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Project Configuration</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl text-slate-400 hover:text-slate-900 shadow-sm border border-slate-100 transition-all">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <Input label="Task Title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Design System Implementation" />
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Context & Details</label>
                                <textarea
                                    className="flex min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Provide some background or specific goals for this task..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Current Status</label>
                                    <select
                                        className="flex h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207L10%2012L15%207%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:20px_20px] bg-[right_12px_center] bg-no-repeat"
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                    >
                                        <option value="todo">To Do</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="done">Completed</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Priority Level</label>
                                    <select
                                        className="flex h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207L10%2012L15%207%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:20px_20px] bg-[right_12px_center] bg-no-repeat"
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value)}
                                    >
                                        <option value="low">Low Priority</option>
                                        <option value="medium">Medium Priority</option>
                                        <option value="high">High Priority</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <Button type="button" variant="ghost" className="font-bold text-slate-400 hover:text-slate-600" onClick={() => setIsModalOpen(false)}>
                                    Discard
                                </Button>
                                <Button type="submit" className="px-10 h-12 shadow-indigo-100">
                                    {editingTask ? 'Save Changes' : 'Launch Task'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
