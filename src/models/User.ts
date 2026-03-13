import mongoose, { Schema, Document } from 'mongoose';

export interface IUser {
  _id: string;
  email: string;
  name: string;
  picture: string;
  googleId: string;
  gmailAccessToken: string;
  gmailRefreshToken: string;
  gmailTokenExpiry: Date;
  settings: {
    autoReplyEnabled: boolean;
    defaultTone: 'professional' | 'friendly' | 'brief';
    syncFrequency: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserDocument extends Omit<IUser, '_id'>, Document {}

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    picture: { type: String, default: '' },
    googleId: { type: String, required: true, unique: true },
    gmailAccessToken: { type: String, default: '' },
    gmailRefreshToken: { type: String, default: '' },
    gmailTokenExpiry: { type: Date },
    settings: {
      autoReplyEnabled: { type: Boolean, default: false },
      defaultTone: {
        type: String,
        enum: ['professional', 'friendly', 'brief'],
        default: 'professional',
      },
      syncFrequency: { type: Number, default: 30 },
    },
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 });
UserSchema.index({ googleId: 1 });

export default mongoose.models.User ||
  mongoose.model<IUserDocument>('User', UserSchema);
