'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { fetcher } from '@/lib/api';
import DashboardLayout from '../dashboard/layout';

export default function ProfilePage() {
    const { user, login } = useAuth();
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setName(user.name || '');
            setEmail(user.email || '');
        }
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const updatedUser = await fetcher('/auth/profile', {
                method: 'PUT',
                body: JSON.stringify({ name, email }),
            });
            // Update the user object in context
            const token = localStorage.getItem('token');
            if (token) {
                login(token, updatedUser);
            }
            setMessage({ type: 'success', text: 'Profile updated successfully! Your changes are now live.' });
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto py-4">
                <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden transform transition-all animate-in">
                    <div className="p-10 border-b border-slate-50 bg-slate-50/50">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-indigo-100">
                                {(name || user?.email || 'U').charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Account Settings</h1>
                                <p className="text-slate-500 font-medium">Manage your digital identity and preferences.</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-10 space-y-8">
                        {message.text && (
                            <div className={`p-5 rounded-2xl text-sm font-semibold flex items-center gap-3 animate-in ${message.type === 'success'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                    : 'bg-rose-50 text-rose-700 border border-rose-100'
                                }`}>
                                {message.type === 'success' ? (
                                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                                ) : (
                                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                )}
                                {message.text}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Input
                                label="Display Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="How should we call you?"
                                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your.email@example.com"
                                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" /></svg>}
                            />
                        </div>

                        <div className="pt-8 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="text-xs font-medium text-slate-400 max-w-sm text-center sm:text-left leading-relaxed">
                                Updating your account details will be reflected across all your workspaces instantly. Make sure your email is verified.
                            </div>
                            <Button type="submit" isLoading={loading} className="px-12 h-14 shadow-indigo-100">
                                Update Profile
                            </Button>
                        </div>
                    </form>
                </div>

                <div className="mt-12 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">Danger Zone</h3>
                            <p className="text-xs font-medium text-slate-400">Permanently delete your account and all data.</p>
                        </div>
                    </div>
                    <Button variant="ghost" className="text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 px-6">
                        Delete Account
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
