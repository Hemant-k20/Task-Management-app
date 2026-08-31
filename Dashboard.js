import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Alert from '../components/Alert';
import TaskCard from '../components/TaskCard';
import { fetchTaskStats, fetchTasks, updateTask } from '../api/taskService';
import { useAuth } from '../context/AuthContext';
import useSocket from '../hooks/useSocket';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setError('');
    try {
      const [statsRes, tasksRes] = await Promise.all([
        fetchTaskStats(),
        fetchTasks({ sortBy: 'createdAt', order: 'desc' }),
      ]);
      setStats(statsRes.stats);
      setRecentTasks(tasksRes.tasks.slice(0, 5));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load your dashboard right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Keep the dashboard fresh when tasks change elsewhere (or in another tab)
  useSocket({
    'task:created': loadData,
    'task:updated': loadData,
    'task:deleted': loadData,
  });

  const handleStatusChange = async (task, status) => {
    try {
      await updateTask(task._id, { status });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update the task status.');
    }
  };

  const greetingName = user?.name?.split(' ')[0] || 'there';

  return (
    <Layout>
      <div className="mb-8 flex flex-col gap-1">
        <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">Hi {greetingName} 👋</h1>
        <p className="text-sm text-ink-400">Here's what's happening across your tasks.</p>
      </div>

      {error && (
        <div className="mb-6">
          <Alert type="error" message={error} onDismiss={() => setError('')} />
        </div>
      )}

      {loading ? (
        <Loader label="Loading your dashboard..." />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Total tasks" value={stats?.total ?? 0} accent="ink" />
            <StatCard label="In progress" value={stats?.byStatus?.['In Progress'] ?? 0} accent="amber" />
            <StatCard label="Completed" value={stats?.byStatus?.Completed ?? 0} accent="teal" />
            <StatCard label="Overdue" value={stats?.overdue ?? 0} accent="coral" sublabel="Past due date" />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl2 border border-ink-100 bg-white p-5 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">By priority</p>
              <div className="mt-3 space-y-2">
                {['High', 'Medium', 'Low'].map((p) => (
                  <div key={p} className="flex items-center justify-between text-sm">
                    <span className="text-ink-600">{p}</span>
                    <span className="font-mono font-semibold text-ink-900">{stats?.byPriority?.[p] ?? 0}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl2 border border-ink-100 bg-white p-5 shadow-card sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">By status</p>
              <div className="mt-3 space-y-2">
                {['Pending', 'In Progress', 'Completed'].map((s) => (
                  <div key={s} className="flex items-center gap-3 text-sm">
                    <span className="w-24 shrink-0 text-ink-600">{s}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-50">
                      <div
                        className="h-full rounded-full bg-teal-500"
                        style={{
                          width: `${stats?.total ? ((stats.byStatus?.[s] ?? 0) / stats.total) * 100 : 0}%`,
                        }}
                      />
                    </div>
                    <span className="w-6 shrink-0 text-right font-mono text-ink-900">
                      {stats?.byStatus?.[s] ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-ink-900">Recent tasks</h2>
              <Link to="/tasks" className="text-sm font-semibold text-teal-600 hover:text-teal-700">
                View all →
              </Link>
            </div>

            {recentTasks.length === 0 ? (
              <EmptyState
                title="No tasks yet"
                description="Create your first task to see it show up here."
                actionLabel="Go to Tasks"
                onAction={() => {
                  window.location.href = '/tasks';
                }}
              />
            ) : (
              <div className="space-y-3">
                {recentTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={() => {
                      window.location.href = '/tasks';
                    }}
                    onDelete={() => {
                      window.location.href = '/tasks';
                    }}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </Layout>
  );
};

export default Dashboard;
