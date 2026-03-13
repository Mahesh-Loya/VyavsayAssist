export type TaskCategory =
  | 'pricing'
  | 'meeting'
  | 'support'
  | 'project_update'
  | 'general';

export type TaskPriority = 'urgent' | 'normal' | 'low';
export type TaskStatus = 'pending' | 'in_progress' | 'done';

export interface ITask {
  _id: string;
  userId: string;
  emailId?: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: Date;
  extractedFrom?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskFilterState {
  status?: TaskStatus | '';
  priority?: TaskPriority | '';
  category?: TaskCategory | '';
  page?: number;
  limit?: number;
}

export interface TasksResponse {
  tasks: ITask[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  done: number;
  urgent: number;
  byCategory: Record<TaskCategory, number>;
}
