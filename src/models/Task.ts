import mongoose, { Schema, Document } from 'mongoose';
import { ITask } from '@/types/task';

export interface ITaskDocument extends Omit<ITask, '_id'>, Document {}

const TaskSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    emailId: { type: Schema.Types.ObjectId, ref: 'Email' },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    category: {
      type: String,
      enum: ['pricing', 'meeting', 'support', 'project_update', 'general'],
      default: 'general',
    },
    priority: {
      type: String,
      enum: ['urgent', 'normal', 'low'],
      default: 'normal',
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'done'],
      default: 'pending',
    },
    dueDate: { type: Date },
    extractedFrom: { type: String },
  },
  { timestamps: true }
);

TaskSchema.index({ userId: 1, status: 1 });
TaskSchema.index({ userId: 1, priority: 1 });
TaskSchema.index({ userId: 1, category: 1 });
TaskSchema.index({ userId: 1, dueDate: 1 });

export default mongoose.models.Task ||
  mongoose.model<ITaskDocument>('Task', TaskSchema);
