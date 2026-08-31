import React, { useEffect, useState, useCallback } from 'react';
import Layout from '../components/Layout';
import TaskFilters from '../components/TaskFilters';
import TaskCard from '../components/TaskCard';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Alert from '../components/Alert';
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/taskService';
import useSocket from '../hooks/useSocket';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [filters, setFilters] = useState({ search: '', status: 'All', priority: 'All' });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [confirmTarget, setConfirmTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadTasks = useCallback(async () => {
    setError('');
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status !== 'All') params.status = filters.status;
      if (filters.priority !== 'All') params.priority = filters.priority;
      const res = await fetchTasks(params);
      setTasks(res.tasks);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load your tasks.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Debounce fetches slightly so typing in search doesn't spam the API
  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(loadTasks, 250);
    return () => clearTimeout(timeout);
  }, [loadTasks]);

  useSocket({
    'task:created': loadTasks,
    'task:updated': loadTasks,
    'task:deleted': loadTasks,
  });

  const openCreateModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleFormSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      const payload = { ...form, dueDate: form.dueDate || null };
      if (editingTask) {
        await updateTask(editingTask._id, payload);
        setSuccessMsg('Task updated successfully');
      } else {
        await createTask(payload);
        setSuccessMsg('Task created successfully');
      }
      setModalOpen(false);
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save the task. Please check the form and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      await updateTask(task._id, { status });
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update the task status.');
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!confirmTarget) return;
    setDeleting(true);
    try {
      await deleteTask(confirmTarget._id);
      setSuccessMsg('Task deleted');
      setConfirmTarget(null);
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the task.');
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    if (!successMsg) return undefined;
    const t = setTimeout(() => setSuccessMsg(''), 3000);
    return () => clearTimeout(t);
  }, [successMsg]);

  const hasActiveFilters = filters.search || filters.status !== 'All' || filters.priority !== 'All';

  return (
    <Layout>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">Tasks</h1>
          <p className="text-sm text-ink-400">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}{hasActiveFilters ? ' matching your filters' : ''}
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-700"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
          New task
        </button>
      </div>

      <div className="mb-6 space-y-4">
        {error && <Alert type="error" message={error} onDismiss={() => setError('')} />}
        {successMsg && <Alert type="success" message={successMsg} onDismiss={() => setSuccessMsg('')} />}
        <TaskFilters filters={filters} onChange={setFilters} />
      </div>

      {loading ? (
        <Loader label="Loading tasks..." />
      ) : tasks.length === 0 ? (
        <EmptyState
          title={hasActiveFilters ? 'No matching tasks' : 'No tasks yet'}
          description={
            hasActiveFilters
              ? 'Try adjusting your search or filters.'
              : 'Create your first task to start tracking your work.'
          }
          actionLabel={hasActiveFilters ? undefined : 'Create a task'}
          onAction={hasActiveFilters ? undefined : openCreateModal}
        />
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={openEditModal}
              onDelete={setConfirmTarget}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <TaskFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialTask={editingTask}
        submitting={submitting}
      />

      <ConfirmDialog
        isOpen={!!confirmTarget}
        title="Delete this task?"
        description={confirmTarget ? `"${confirmTarget.title}" will be permanently removed.` : ''}
        confirmLabel="Delete task"
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmTarget(null)}
        loading={deleting}
      />
    </Layout>
  );
};

export default Tasks;
