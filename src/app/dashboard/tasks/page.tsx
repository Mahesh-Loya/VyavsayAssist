'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTasks } from '@/hooks/useTasks';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { CreateTaskDialog } from '@/components/tasks/CreateTaskDialog';
import { EditTaskDialog } from '@/components/tasks/EditTaskDialog';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { ITask, TaskFilterState, TaskStatus } from '@/types/task';
import { Plus } from 'lucide-react';

export default function TasksPage() {
  const router = useRouter();
  const [filters, setFilters] = useState<TaskFilterState>({});
  const [createOpen, setCreateOpen] = useState(false);
  const [editTask, setEditTask] = useState<ITask | null>(null);
  const { tasks, isLoading, mutate } = useTasks(filters);

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        mutate();
        toast({ title: `Task marked as ${status}`, variant: 'success' });
      }
    } catch {
      toast({ title: 'Failed to update task', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (res.ok) {
        mutate();
        toast({ title: 'Task deleted', variant: 'success' });
      }
    } catch {
      toast({ title: 'Failed to delete task', variant: 'destructive' });
    }
  };

  const handleTaskCreated = (task: ITask) => {
    mutate();
  };

  const handleTaskUpdated = (task: ITask) => {
    mutate();
    setEditTask(null);
  };

  const handleViewEmail = (emailId: string) => {
    router.push(`/dashboard/emails/${emailId}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Task Management</h2>
          <p className="text-sm text-slate-500">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" /> New Task
        </Button>
      </div>

      <TaskFilters filters={filters} onChange={setFilters} />

      <TaskList
        tasks={tasks}
        isLoading={isLoading}
        onStatusChange={handleStatusChange}
        onEdit={setEditTask}
        onDelete={handleDelete}
        onViewEmail={handleViewEmail}
      />

      <CreateTaskDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={handleTaskCreated}
      />

      {editTask && (
        <EditTaskDialog
          task={editTask}
          open={!!editTask}
          onClose={() => setEditTask(null)}
          onUpdated={handleTaskUpdated}
        />
      )}
    </div>
  );
}
