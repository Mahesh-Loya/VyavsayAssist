# 📋 VyavsayAssist (AI Business Copilot) — Product Requirements Document

> **Version:** 1.0 | **Date:** 2026-03-12 | **Author:** Mahesh | **Type:** Hackathon Project

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Complete Project Structure](#2-complete-project-structure)
3. [Database Schemas](#3-database-schemas)
4. [API Endpoints Specification](#4-api-endpoints-specification)
5. [UI Component Specifications](#5-ui-component-specifications)
6. [Environment Variables](#6-environment-variables)
7. [AI Prompts for Gemini](#7-ai-prompts-for-gemini)
8. [Implementation Steps](#8-implementation-steps)
9. [Acceptance Criteria](#9-acceptance-criteria)
10. [MVP Feature Scope](#10-mvp-feature-scope)
11. [Common Issues & Solutions](#11-common-issues--solutions)
12. [Resources & Documentation](#12-resources--documentation)

---

## 1. Project Overview

### 🎯 Project Details

| Field | Value |
|---|---|
| **Project Name** | VyavsayAssist (AI Business Copilot) |
| **Type** | Full-Stack Web Application |
| **Timeline** | 5–6 Days |
| **Developer** | Solo (Mahesh) |
| **Purpose** | Hackathon project to automate email processing for small businesses |

### 💡 What to Build

A **Next.js** web application that:

- Connects to a user's **Gmail account** via OAuth 2.0
- Fetches and displays incoming emails in a clean dashboard
- Uses **Google Gemini 1.5 Flash AI** to analyze each email
- **Automatically extracts** tasks, categories, and priorities
- **Generates contextual reply suggestions** in 3 tones: Professional, Friendly, and Brief
- Provides a **task management dashboard** to track extracted action items
- Allows users to **send replies directly** via Gmail or copy them to clipboard
- Supports **user settings** for auto-reply, default tone, and sync frequency

### 🏗️ Tech Stack

```
Frontend + Backend : Next.js 14 (App Router) + TypeScript
Styling            : Tailwind CSS + shadcn/ui
Database           : MongoDB Atlas (Free Tier)
Authentication     : NextAuth.js v5 (Google OAuth 2.0)
AI                 : Google Gemini 1.5 Flash API
Email              : Gmail API (OAuth 2.0)
Deployment         : Vercel
State Management   : React Context + SWR
```

---

## 2. Complete Project Structure

```
ai-business-copilot/
├── .env.local                        # Environment variables (never commit)
├── .gitignore
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json
├── components.json                   # shadcn/ui configuration
│
├── public/
│   ├── favicon.ico
│   └── logo.svg
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout with providers
│   │   ├── page.tsx                  # Landing / login page
│   │   ├── globals.css               # Global styles
│   │   │
│   │   ├── (auth)/                   # Auth route group
│   │   │   └── login/
│   │   │       └── page.tsx          # Login page with Google OAuth button
│   │   │
│   │   ├── dashboard/                # Protected dashboard area
│   │   │   ├── layout.tsx            # Dashboard layout (sidebar + header)
│   │   │   ├── page.tsx              # Dashboard home (stats overview)
│   │   │   ├── emails/
│   │   │   │   ├── page.tsx          # Email list view
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx      # Email detail view with AI results
│   │   │   ├── tasks/
│   │   │   │   └── page.tsx          # Task management view
│   │   │   └── settings/
│   │   │       └── page.tsx          # User settings page
│   │   │
│   │   └── api/                      # API Route Handlers
│   │       ├── auth/
│   │       │   └── [...nextauth]/
│   │       │       └── route.ts      # NextAuth.js handler
│   │       ├── gmail/
│   │       │   ├── connect/
│   │       │   │   └── route.ts      # Initiate Gmail OAuth connection
│   │       │   ├── status/
│   │       │   │   └── route.ts      # Check Gmail connection status
│   │       │   ├── sync/
│   │       │   │   └── route.ts      # Trigger email sync from Gmail
│   │       │   ├── list/
│   │       │   │   └── route.ts      # List fetched emails (with filters)
│   │       │   └── send/
│   │       │       └── route.ts      # Send reply via Gmail API
│   │       ├── ai/
│   │       │   ├── process/
│   │       │   │   └── route.ts      # Process single email with Gemini
│   │       │   └── regenerate-reply/
│   │       │       └── route.ts      # Regenerate reply for specific tone
│   │       ├── tasks/
│   │       │   ├── route.ts          # GET all tasks / POST create task
│   │       │   ├── [id]/
│   │       │   │   └── route.ts      # GET / PUT / DELETE single task
│   │       │   └── stats/
│   │       │       └── route.ts      # Task statistics
│   │       └── user/
│   │           └── settings/
│   │               └── route.ts      # GET / PUT user settings
│   │
│   ├── components/                   # React components
│   │   ├── ui/                       # shadcn/ui base components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── toast.tsx
│   │   │   └── skeleton.tsx
│   │   │
│   │   ├── auth/
│   │   │   └── GoogleSignInButton.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   └── Header.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   └── StatsCard.tsx
│   │   │
│   │   ├── emails/
│   │   │   ├── EmailCard.tsx
│   │   │   ├── EmailList.tsx
│   │   │   └── EmailDetail.tsx
│   │   │
│   │   ├── shared/
│   │   │   ├── CategoryBadge.tsx
│   │   │   └── PriorityBadge.tsx
│   │   │
│   │   ├── tasks/
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskFilters.tsx
│   │   │   ├── CreateTaskDialog.tsx
│   │   │   └── EditTaskDialog.tsx
│   │   │
│   │   └── reply/
│   │       ├── ReplyGenerator.tsx
│   │       ├── ToneSelector.tsx
│   │       └── ReplyPreview.tsx
│   │
│   ├── lib/                          # Utility libraries
│   │   ├── mongodb.ts                # MongoDB connection singleton
│   │   ├── auth.ts                   # NextAuth.js config
│   │   ├── gmail.ts                  # Gmail API service class
│   │   ├── gemini.ts                 # Gemini AI service wrapper
│   │   ├── encryption.ts             # Token encryption/decryption
│   │   └── utils.ts                  # General utilities (cn, formatDate)
│   │
│   ├── models/                       # Mongoose models
│   │   ├── User.ts
│   │   ├── Email.ts
│   │   ├── Task.ts
│   │   └── Reply.ts
│   │
│   ├── types/                        # TypeScript type definitions
│   │   ├── email.ts
│   │   ├── task.ts
│   │   ├── reply.ts
│   │   └── next-auth.d.ts            # NextAuth session augmentation
│   │
│   └── hooks/                        # Custom React hooks
│       ├── useEmails.ts              # SWR hook for email data
│       ├── useTasks.ts               # SWR hook for task data
│       └── useGmailStatus.ts         # SWR hook for Gmail connection status
```

---

## 3. Database Schemas

### 🗄️ User Model

**TypeScript Interface:**

```typescript
// src/types/user.ts
export interface IUser {
  _id: string;
  email: string;
  name: string;
  picture: string;
  googleId: string;
  gmailAccessToken: string;      // AES-256 encrypted
  gmailRefreshToken: string;     // AES-256 encrypted
  gmailTokenExpiry: Date;
  settings: {
    autoReplyEnabled: boolean;
    defaultTone: 'professional' | 'friendly' | 'brief';
    syncFrequency: number;       // minutes: 15 | 30 | 60 | 120
  };
  createdAt: Date;
  updatedAt: Date;
}
```

**Mongoose Schema:**

```typescript
// src/models/User.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDocument extends IUser, Document {}

const UserSchema = new Schema<IUserDocument>(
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
```

---

### 🗄️ Email Model

**TypeScript Interface:**

```typescript
// src/types/email.ts
export type EmailCategory =
  | 'pricing'
  | 'meeting'
  | 'support'
  | 'project_update'
  | 'general';

export type EmailPriority = 'urgent' | 'normal' | 'low';

export interface IEmail {
  _id: string;
  userId: string;
  gmailMessageId: string;
  threadId: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  bodyHtml: string;
  processed: boolean;
  processedAt?: Date;
  summary?: string;
  category?: EmailCategory;
  priority?: EmailPriority;
  labels: string[];
  isRead: boolean;
  hasAttachments: boolean;
  createdAt: Date;
}
```

**Mongoose Schema:**

```typescript
// src/models/Email.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IEmailDocument extends IEmail, Document {}

const EmailSchema = new Schema<IEmailDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  gmailMessageId: { type: String, required: true },
  threadId: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  subject: { type: String, default: '(no subject)' },
  body: { type: String, default: '' },
  bodyHtml: { type: String, default: '' },
  processed: { type: Boolean, default: false },
  processedAt: { type: Date },
  summary: { type: String },
  category: {
    type: String,
    enum: ['pricing', 'meeting', 'support', 'project_update', 'general'],
  },
  priority: { type: String, enum: ['urgent', 'normal', 'low'] },
  labels: [{ type: String }],
  isRead: { type: Boolean, default: false },
  hasAttachments: { type: Boolean, default: false },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24 * 30, // TTL: 30 days
  },
});

EmailSchema.index({ userId: 1, createdAt: -1 });
EmailSchema.index({ userId: 1, gmailMessageId: 1 }, { unique: true });
EmailSchema.index({ userId: 1, category: 1 });
EmailSchema.index({ userId: 1, priority: 1 });
EmailSchema.index({ userId: 1, processed: 1 });

export default mongoose.models.Email ||
  mongoose.model<IEmailDocument>('Email', EmailSchema);
```

---

### 🗄️ Task Model

**TypeScript Interface:**

```typescript
// src/types/task.ts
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
  extractedFrom?: string;   // Gmail message ID
  createdAt: Date;
  updatedAt: Date;
}
```

**Mongoose Schema:**

```typescript
// src/models/Task.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITaskDocument extends ITask, Document {}

const TaskSchema = new Schema<ITaskDocument>(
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
```

---

### 🗄️ Reply Model

**TypeScript Interface:**

```typescript
// src/types/reply.ts
export type ReplyTone = 'professional' | 'friendly' | 'brief';

export interface IReply {
  _id: string;
  userId: string;
  emailId: string;
  suggestedReplies: {
    professional: string;
    friendly: string;
    brief: string;
  };
  selectedReply?: ReplyTone;
  finalReply?: string;        // User-edited version
  sentViaSystem: boolean;
  sentAt?: Date;
  gmailMessageId?: string;    // ID of sent Gmail message
  createdAt: Date;
  updatedAt: Date;
}
```

**Mongoose Schema:**

```typescript
// src/models/Reply.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IReplyDocument extends IReply, Document {}

const ReplySchema = new Schema<IReplyDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    emailId: { type: Schema.Types.ObjectId, ref: 'Email', required: true },
    suggestedReplies: {
      professional: { type: String, required: true },
      friendly: { type: String, required: true },
      brief: { type: String, required: true },
    },
    selectedReply: {
      type: String,
      enum: ['professional', 'friendly', 'brief'],
    },
    finalReply: { type: String },
    sentViaSystem: { type: Boolean, default: false },
    sentAt: { type: Date },
    gmailMessageId: { type: String },
  },
  { timestamps: true }
);

ReplySchema.index({ userId: 1, emailId: 1 }, { unique: true });
ReplySchema.index({ userId: 1, sentViaSystem: 1 });

export default mongoose.models.Reply ||
  mongoose.model<IReplyDocument>('Reply', ReplySchema);
```

---

## 4. API Endpoints Specification

### 🔌 Authentication (NextAuth)

| Method | Path | Description | Auth Required |
|--------|------|-------------|:---:|
| `GET` | `/api/auth/session` | Get current session | No |
| `GET` | `/api/auth/signin` | Redirect to Google OAuth | No |
| `POST` | `/api/auth/signout` | Sign out and clear session | Yes |
| `GET` | `/api/auth/callback/google` | OAuth callback from Google | No |

---

### 🔌 Gmail Integration

#### `GET /api/gmail/connect`

Initiates Gmail OAuth flow, adds the required Gmail scopes and redirects user to Google's consent screen.

**Authentication:** Required  
**Response:**
```json
{ "url": "https://accounts.google.com/o/oauth2/auth?..." }
```

---

#### `GET /api/gmail/status`

Returns the current Gmail connection status for the logged-in user.

**Authentication:** Required  
**Response:**
```json
{
  "connected": true,
  "email": "user@gmail.com",
  "tokenExpiry": "2026-03-13T00:00:00.000Z"
}
```

---

#### `POST /api/gmail/sync`

Triggers a manual Gmail sync to fetch new emails from the last 7 days.

**Authentication:** Required  
**Request Body:**
```json
{ "maxResults": 50 }
```
**Response:**
```json
{
  "synced": 12,
  "skipped": 3,
  "total": 15
}
```

---

#### `GET /api/gmail/list`

Returns paginated list of emails stored in MongoDB for the current user.

**Authentication:** Required  
**Query Parameters:**

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | number | `1` | Page number |
| `limit` | number | `20` | Items per page |
| `category` | string | — | Filter by category |
| `priority` | string | — | Filter by priority |
| `processed` | boolean | — | Filter by AI processing status |
| `search` | string | — | Search subject/from/body |

**Response:**
```json
{
  "emails": [ { "...": "..." } ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 87,
    "pages": 5
  }
}
```

---

#### `POST /api/gmail/send`

Sends a reply to a specific email thread via Gmail API.

**Authentication:** Required  
**Request Body:**
```json
{
  "emailId": "mongo-object-id",
  "replyText": "Thank you for your message...",
  "tone": "professional"
}
```
**Response:**
```json
{
  "success": true,
  "gmailMessageId": "18d7f3c9a8b6e1d2"
}
```

---

### 🔌 AI Processing

#### `POST /api/ai/process`

Processes a single email using Gemini AI: generates summary, category, priority, tasks, and all three reply tones.

**Authentication:** Required  
**Request Body:**
```json
{ "emailId": "mongo-object-id" }
```
**Response:**
```json
{
  "success": true,
  "email": {
    "summary": "Client is requesting a revised quote...",
    "category": "pricing",
    "priority": "urgent"
  },
  "tasks": [
    { "title": "Send revised quote", "description": "...", "dueDate": "2026-03-14" }
  ],
  "replies": {
    "professional": "Dear [Name], Thank you for reaching out...",
    "friendly": "Hi! Thanks for getting back to us...",
    "brief": "Hi, we'll send the revised quote by EOD."
  }
}
```

---

#### `POST /api/ai/regenerate-reply`

Regenerates reply suggestions for a single tone without reprocessing the entire email.

**Authentication:** Required  
**Request Body:**
```json
{
  "emailId": "mongo-object-id",
  "tone": "friendly",
  "additionalContext": "Mention the discount we discussed"
}
```
**Response:**
```json
{
  "success": true,
  "reply": "Hey! Great speaking with you — as we discussed, here's your discount..."
}
```

---

### 🔌 Task Management

#### `GET /api/tasks`

Returns all tasks for the current user with optional filters.

**Authentication:** Required  
**Query Parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `pending` \| `in_progress` \| `done` |
| `priority` | string | `urgent` \| `normal` \| `low` |
| `category` | string | Email category |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 20) |

**Response:**
```json
{
  "tasks": [ { "...": "..." } ],
  "pagination": { "page": 1, "limit": 20, "total": 34, "pages": 2 }
}
```

---

#### `POST /api/tasks`

Creates a new task manually.

**Authentication:** Required  
**Request Body:**
```json
{
  "title": "Follow up with client",
  "description": "Send revised pricing proposal",
  "category": "pricing",
  "priority": "urgent",
  "dueDate": "2026-03-15"
}
```
**Response:**
```json
{ "task": { "_id": "...", "title": "Follow up with client", "..." : "..." } }
```

---

#### `GET /api/tasks/:id`

Returns a single task by ID.

**Authentication:** Required  
**Response:**
```json
{ "task": { "_id": "...", "title": "...", "..." : "..." } }
```

---

#### `PUT /api/tasks/:id`

Updates an existing task.

**Authentication:** Required  
**Request Body** (all fields optional):
```json
{
  "title": "Updated title",
  "status": "in_progress",
  "priority": "normal",
  "dueDate": "2026-03-20"
}
```
**Response:**
```json
{ "task": { "_id": "...", "..." : "..." } }
```

---

#### `DELETE /api/tasks/:id`

Deletes a task.

**Authentication:** Required  
**Response:**
```json
{ "success": true }
```

---

#### `GET /api/tasks/stats`

Returns task statistics for the dashboard.

**Authentication:** Required  
**Response:**
```json
{
  "total": 34,
  "pending": 12,
  "inProgress": 8,
  "done": 14,
  "urgent": 5,
  "byCategory": {
    "pricing": 10,
    "meeting": 8,
    "support": 6,
    "project_update": 7,
    "general": 3
  }
}
```

---

### 🔌 User Settings

#### `GET /api/user/settings`

Returns the current user's settings.

**Authentication:** Required  
**Response:**
```json
{
  "settings": {
    "autoReplyEnabled": false,
    "defaultTone": "professional",
    "syncFrequency": 30
  }
}
```

---

#### `PUT /api/user/settings`

Updates user settings.

**Authentication:** Required  
**Request Body** (all fields optional):
```json
{
  "autoReplyEnabled": true,
  "defaultTone": "friendly",
  "syncFrequency": 60
}
```
**Response:**
```json
{
  "settings": {
    "autoReplyEnabled": true,
    "defaultTone": "friendly",
    "syncFrequency": 60
  }
}
```

---

## 5. UI Component Specifications

### 🎨 Design System

#### Color Scheme (Tailwind Classes)

**Priority Colors:**

| Priority | Background | Text | Border |
|----------|-----------|------|--------|
| `urgent` | `bg-red-100` | `text-red-700` | `border-red-200` |
| `normal` | `bg-blue-100` | `text-blue-700` | `border-blue-200` |
| `low` | `bg-gray-100` | `text-gray-600` | `border-gray-200` |

**Category Colors:**

| Category | Background | Text |
|----------|-----------|------|
| `pricing` | `bg-green-100` | `text-green-700` |
| `meeting` | `bg-purple-100` | `text-purple-700` |
| `support` | `bg-orange-100` | `text-orange-700` |
| `project_update` | `bg-cyan-100` | `text-cyan-700` |
| `general` | `bg-gray-100` | `text-gray-600` |

**Base Colors:**

```typescript
// tailwind.config.ts additions
const colors = {
  primary: '#2563EB',     // blue-600
  secondary: '#7C3AED',   // violet-600
  background: '#F8FAFC',  // slate-50
  surface: '#FFFFFF',
  border: '#E2E8F0',      // slate-200
  text: {
    primary: '#1E293B',   // slate-800
    secondary: '#64748B', // slate-500
    muted: '#94A3B8',     // slate-400
  },
};
```

---

### 🎨 Key Components

#### `GoogleSignInButton`

```typescript
// src/components/auth/GoogleSignInButton.tsx
interface GoogleSignInButtonProps {
  loading?: boolean;
}

// Layout: White button with Google SVG logo, full width
// - Shows spinner when loading
// - onClick triggers signIn('google')
// - Text: "Continue with Google"
```

---

#### `Sidebar`

```typescript
// src/components/layout/Sidebar.tsx
// Layout: Fixed left sidebar, 240px wide
// Nav items with icons (lucide-react):
//   - Dashboard    → /dashboard           (LayoutDashboard icon)
//   - Emails       → /dashboard/emails    (Mail icon)
//   - Tasks        → /dashboard/tasks     (CheckSquare icon)
//   - Settings     → /dashboard/settings  (Settings icon)
// Bottom: User avatar, name, email, sign-out button
// Active state: bg-blue-50 text-blue-600 font-medium
```

---

#### `Header`

```typescript
// src/components/layout/Header.tsx
interface HeaderProps {
  title: string;
  subtitle?: string;
}

// Layout: Top bar, 64px height
// - Left: Page title + optional subtitle
// - Right: Sync button (with last-sync timestamp), notification bell, user avatar
```

---

#### `StatsCard`

```typescript
// src/components/dashboard/StatsCard.tsx
interface StatsCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
}

// Layout: Card with colored icon background, large number, title, optional trend
// Used on dashboard for: Total Emails, Unprocessed, Pending Tasks, Urgent Items
```

---

#### `EmailCard`

```typescript
// src/components/emails/EmailCard.tsx
interface EmailCardProps {
  email: IEmail;
  onClick: (id: string) => void;
  selected?: boolean;
}

// Layout: List item card
// - From (sender name, bold) + timestamp (right-aligned)
// - Subject (medium weight)
// - Body preview (2 lines, truncated, gray)
// - Bottom row: CategoryBadge + PriorityBadge + (if processed) ✓ AI badge
// - Selected state: left blue border, light blue background
// - Unread: left bold border indicator
```

---

#### `EmailList`

```typescript
// src/components/emails/EmailList.tsx
interface EmailListProps {
  filters?: {
    category?: EmailCategory;
    priority?: EmailPriority;
    processed?: boolean;
    search?: string;
  };
}

// Layout: Scrollable list with search bar on top
// - Search input with debounce (300ms)
// - Filter chips row: All | Unprocessed | Urgent | by category
// - Virtualized list of EmailCard components
// - Skeleton loading state (5 skeleton cards)
// - Empty state: illustration + "No emails found" + CTA to sync
// - Pagination: "Load more" button at bottom
```

---

#### `EmailDetail`

```typescript
// src/components/emails/EmailDetail.tsx
interface EmailDetailProps {
  emailId: string;
}

// Layout: Two-column on desktop, stacked on mobile
// Left panel (60%):
//   - Email header: From, To, Subject, Date
//   - Body rendered as HTML (sanitized with DOMPurify)
//   - "Process with AI" button (if not yet processed)
//   - Loading state during AI processing
// Right panel (40%):
//   - AI Results section:
//     - Summary card
//     - Category + Priority badges
//     - Extracted tasks list
//   - Reply Generator component (if processed)
```

---

#### `CategoryBadge`

```typescript
// src/components/shared/CategoryBadge.tsx
interface CategoryBadgeProps {
  category: EmailCategory;
  size?: 'sm' | 'md';
}

// Renders: <Badge> with category-specific color + label text
// Labels: pricing → "💰 Pricing", meeting → "📅 Meeting",
//         support → "🎧 Support", project_update → "📊 Project Update",
//         general → "📧 General"
```

---

#### `PriorityBadge`

```typescript
// src/components/shared/PriorityBadge.tsx
interface PriorityBadgeProps {
  priority: EmailPriority;
  size?: 'sm' | 'md';
}

// Renders: <Badge> with priority-specific color + icon
// Labels: urgent → "🔴 Urgent", normal → "🔵 Normal", low → "⚪ Low"
```

---

#### `TaskCard`

```typescript
// src/components/tasks/TaskCard.tsx
interface TaskCardProps {
  task: ITask;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onEdit: (task: ITask) => void;
  onDelete: (id: string) => void;
  onViewEmail?: (emailId: string) => void;
}

// Layout: Card with left colored priority border
// - Checkbox (toggles pending ↔ done)
// - Title (strikethrough when done)
// - Description (gray, 2 lines max)
// - Bottom: CategoryBadge + PriorityBadge + due date
// - Right: "..." menu → Edit, Delete, View Email
```

---

#### `TaskList`

```typescript
// src/components/tasks/TaskList.tsx
// Layout: Grid of TaskCard components
// Groups: "Urgent" section first, then "Normal", then "Low"
// Empty state per group: subtle text
// Loading: Skeleton cards
```

---

#### `TaskFilters`

```typescript
// src/components/tasks/TaskFilters.tsx
interface TaskFiltersProps {
  filters: TaskFilterState;
  onChange: (filters: TaskFilterState) => void;
}

// Layout: Horizontal filter bar
// - Status tabs: All | Pending | In Progress | Done
// - Priority dropdown: All | Urgent | Normal | Low
// - Category dropdown: All | Pricing | Meeting | Support | ...
// - Clear filters button (shown when filters active)
```

---

#### `CreateTaskDialog`

```typescript
// src/components/tasks/CreateTaskDialog.tsx
interface CreateTaskDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: (task: ITask) => void;
  emailId?: string;   // Pre-fill source email
}

// Dialog form fields:
// - Title (text input, required)
// - Description (textarea)
// - Category (select)
// - Priority (select)
// - Due Date (date input)
// Actions: Cancel | Create Task
```

---

#### `EditTaskDialog`

```typescript
// src/components/tasks/EditTaskDialog.tsx
interface EditTaskDialogProps {
  task: ITask;
  open: boolean;
  onClose: () => void;
  onUpdated: (task: ITask) => void;
}

// Same form as CreateTaskDialog, pre-filled with task data
// Actions: Cancel | Save Changes
```

---

#### `ReplyGenerator`

```typescript
// src/components/reply/ReplyGenerator.tsx
interface ReplyGeneratorProps {
  emailId: string;
  suggestedReplies: IReply['suggestedReplies'];
  onSend: (text: string, tone: ReplyTone) => Promise<void>;
}

// Layout: Full-width panel below email AI results
// Contains: ToneSelector + ReplyPreview + action buttons
// Actions:
//   - "Copy to Clipboard" → toast success
//   - "Send via Gmail" → confirmation dialog → API call
//   - "Regenerate" → calls /api/ai/regenerate-reply
```

---

#### `ToneSelector`

```typescript
// src/components/reply/ToneSelector.tsx
interface ToneSelectorProps {
  selected: ReplyTone;
  onChange: (tone: ReplyTone) => void;
}

// Layout: Three-button pill selector
// - Professional: 👔
// - Friendly: 😊
// - Brief: ⚡
// Selected: filled blue background, white text
// Unselected: white background, gray text, border
```

---

#### `ReplyPreview`

```typescript
// src/components/reply/ReplyPreview.tsx
interface ReplyPreviewProps {
  reply: string;
  editable?: boolean;
  onChange?: (text: string) => void;
}

// Layout: Rounded card with subtle background
// Shows reply text in textarea (if editable) or read-only div
// Character count shown bottom-right
// Edit toggle button top-right
```

---

## 6. Environment Variables

### 📄 `.env.local` Template

```bash
# ─── MongoDB ──────────────────────────────────────────────────────────────────
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/vyavsayassist?retryWrites=true&w=majority

# ─── NextAuth ─────────────────────────────────────────────────────────────────
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-here     # generate: openssl rand -base64 32

# ─── Google OAuth (Client ID + Secret) ────────────────────────────────────────
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your-client-secret-here

# ─── Gemini AI ────────────────────────────────────────────────────────────────
GEMINI_API_KEY=AIzaSy-your-gemini-api-key-here

# ─── Encryption (for storing Gmail tokens) ───────────────────────────────────
ENCRYPTION_KEY=your-64-char-hex-key-here      # generate: openssl rand -hex 32
```

---

### 🔑 How to Get API Keys

#### MongoDB Atlas

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com) and sign up / log in
2. Click **"Create"** → choose **"M0 Free"** tier → select region closest to you
3. Set database username & password (avoid special characters in password)
4. Under **"Network Access"** → **"Add IP Address"** → **"Allow Access from Anywhere"** (`0.0.0.0/0`) for development; use specific IPs in production
5. Under **"Database"** → **"Connect"** → **"Drivers"** → copy the connection string
6. Replace `<username>` and `<password>` in the string; append `/vyavsayassist` as the database name

**Connection String Format:**
```
mongodb+srv://mahesh:<password>@cluster0.xxxxx.mongodb.net/vyavsayassist?retryWrites=true&w=majority
```

---

#### Google Cloud Console (OAuth + Gmail API)

1. Go to [https://console.cloud.google.com](https://console.cloud.google.com) → Create new project: **"VyavsayAssist"**
2. **Enable Gmail API:**
   - Navigate to **APIs & Services** → **Library**
   - Search for **"Gmail API"** → Click **Enable**
3. **Configure OAuth Consent Screen:**
   - Go to **APIs & Services** → **OAuth consent screen**
   - Select **External** → Fill in app name, support email, developer email
   - Add scopes:
     ```
     https://www.googleapis.com/auth/gmail.readonly
     https://www.googleapis.com/auth/gmail.send
     https://www.googleapis.com/auth/userinfo.email
     https://www.googleapis.com/auth/userinfo.profile
     ```
   - Add test users (your email) while in development
4. **Create OAuth Credentials:**
   - Go to **APIs & Services** → **Credentials** → **Create Credentials** → **OAuth client ID**
   - Application type: **Web application**
   - Name: **VyavsayAssist**
   - **Authorized JavaScript origins:**
     ```
     http://localhost:3000
     https://your-app.vercel.app
     ```
   - **Authorized redirect URIs:**
     ```
     http://localhost:3000/api/auth/callback/google
     https://your-app.vercel.app/api/auth/callback/google
     ```
5. Copy **Client ID** and **Client Secret**

---

#### Google AI Studio (Gemini API Key)

1. Go to [https://aistudio.google.com](https://aistudio.google.com)
2. Click **"Get API key"** → **"Create API key"** → Select the VyavsayAssist project
3. Copy the key

**Free Tier Limits:**
- 15 requests per minute
- 1,500 requests per day
- 1 million tokens per minute

---

#### Generate Encryption Keys

```bash
# NEXTAUTH_SECRET (base64, 32 bytes)
openssl rand -base64 32

# ENCRYPTION_KEY (hex, 32 bytes = 64 hex chars)
openssl rand -hex 32
```

---

## 7. AI Prompts for Gemini

### 🤖 Email Summarization

```typescript
// src/lib/gemini.ts
const SUMMARIZE_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Summarize the following email in exactly 2-3 concise sentences.
Focus on: who sent it, what they want or need, and any deadlines mentioned.
Do not include greetings or sign-offs.
Return ONLY the summary text, no labels or formatting.

Subject: ${subject}

Email Body:
${emailBody}
`;
```

---

### 🤖 Category Classification

```typescript
const CATEGORIZE_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Classify the following email into EXACTLY ONE of these categories:
- pricing     : quotes, invoices, pricing questions, payment issues
- meeting     : meeting requests, scheduling, calendar invites, calls
- support     : customer complaints, bug reports, help requests, issues
- project_update : status updates, progress reports, milestones, deliverables
- general     : everything else

Return ONLY the category keyword (e.g., "pricing") with no explanation.

Subject: ${subject}

Email Body:
${emailBody}
`;
```

---

### 🤖 Priority Detection

```typescript
const PRIORITIZE_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Determine the priority of the following email.

Priority levels:
- urgent : requires response within 24 hours, contains words like "ASAP", "urgent", "critical", "deadline today", "immediately", legal or financial risks
- normal : requires response within 2-3 days, regular business communication
- low    : no time pressure, FYIs, newsletters, informational emails

Return ONLY one word: "urgent", "normal", or "low".

Subject: ${subject}

Email Body:
${emailBody}
`;
```

---

### 🤖 Task Extraction

```typescript
const EXTRACT_TASKS_PROMPT = (emailBody: string, subject: string) => `
You are an AI assistant for a business email management app.

Extract all actionable tasks from the following email.
A task is something the recipient needs to DO (not just read or know).

Return a JSON array of tasks. Each task must have:
- "title": short action phrase (max 60 chars), start with a verb
- "description": more detail about the task (1-2 sentences)
- "dueDate": ISO date string "YYYY-MM-DD" if mentioned, otherwise null

If no tasks are found, return an empty array: []

Return ONLY valid JSON, no markdown, no explanation.

Subject: ${subject}

Email Body:
${emailBody}
`;
```

**Example Output:**
```json
[
  {
    "title": "Send revised pricing proposal",
    "description": "Client requested updated pricing with 15% discount for annual plan.",
    "dueDate": "2026-03-14"
  },
  {
    "title": "Schedule product demo call",
    "description": "Set up a 30-minute demo for the new dashboard features.",
    "dueDate": null
  }
]
```

---

### 🤖 Reply Generation — Professional Tone

```typescript
const PROFESSIONAL_REPLY_PROMPT = (
  emailBody: string,
  subject: string,
  summary: string
) => `
You are an AI assistant helping a business owner write professional email replies.

Write a professional, polite, and formal reply to the following email.
Guidelines:
- Start with "Dear [Name]," or "Hello [Name],"
- Acknowledge their request or concern
- Provide a clear, helpful response
- Use formal business language
- End with "Best regards," or "Sincerely,"
- Length: 3-5 sentences
- Do not use placeholders like [Your Name] — leave the sign-off as just the closing

Email Summary: ${summary}
Subject: ${subject}

Original Email:
${emailBody}
`;
```

---

### 🤖 Reply Generation — Friendly Tone

```typescript
const FRIENDLY_REPLY_PROMPT = (
  emailBody: string,
  subject: string,
  summary: string
) => `
You are an AI assistant helping a business owner write warm, friendly email replies.

Write a warm and conversational reply to the following email.
Guidelines:
- Start with "Hi [Name]!" or "Hey [Name],"
- Be enthusiastic and approachable
- Use conversational language, contractions are fine
- Keep it positive and helpful
- End with "Thanks," or "Cheers," or "Looking forward to it!"
- Length: 3-5 sentences

Email Summary: ${summary}
Subject: ${subject}

Original Email:
${emailBody}
`;
```

---

### 🤖 Reply Generation — Brief Tone

```typescript
const BRIEF_REPLY_PROMPT = (
  emailBody: string,
  subject: string,
  summary: string
) => `
You are an AI assistant helping a business owner write quick, to-the-point email replies.

Write a concise reply to the following email.
Guidelines:
- Get straight to the point — no fluff
- Maximum 2-3 sentences
- Still polite but no lengthy formalities
- Address the core request only
- No opening salutation needed, or use a single "Hi,"

Email Summary: ${summary}
Subject: ${subject}

Original Email:
${emailBody}
`;
```

---

### 🤖 Gemini Service Wrapper

```typescript
// src/lib/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  generationConfig: {
    temperature: 0.3,       // Lower = more deterministic
    maxOutputTokens: 1024,
  },
});

export async function callGemini(prompt: string): Promise<string> {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('AI processing failed. Please try again.');
  }
}

export async function processEmail(email: {
  subject: string;
  body: string;
}): Promise<{
  summary: string;
  category: string;
  priority: string;
  tasks: Array<{ title: string; description: string; dueDate: string | null }>;
  replies: { professional: string; friendly: string; brief: string };
}> {
  const [summary, category, priority, tasksRaw] = await Promise.all([
    callGemini(SUMMARIZE_PROMPT(email.body, email.subject)),
    callGemini(CATEGORIZE_PROMPT(email.body, email.subject)),
    callGemini(PRIORITIZE_PROMPT(email.body, email.subject)),
    callGemini(EXTRACT_TASKS_PROMPT(email.body, email.subject)),
  ]);

  const tasks = JSON.parse(tasksRaw.replace(/```json\n?|```/g, '').trim());

  const [professional, friendly, brief] = await Promise.all([
    callGemini(PROFESSIONAL_REPLY_PROMPT(email.body, email.subject, summary)),
    callGemini(FRIENDLY_REPLY_PROMPT(email.body, email.subject, summary)),
    callGemini(BRIEF_REPLY_PROMPT(email.body, email.subject, summary)),
  ]);

  return {
    summary,
    category: category.toLowerCase().trim(),
    priority: priority.toLowerCase().trim(),
    tasks,
    replies: { professional, friendly, brief },
  };
}
```

---

## 8. Implementation Steps

### 🚀 Phase 1: Project Setup (Day 1 Morning)

```bash
# Create Next.js app with TypeScript + Tailwind
npx create-next-app@latest ai-business-copilot \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd ai-business-copilot

# Install core dependencies
npm install \
  mongoose \
  next-auth@beta \
  @auth/mongodb-adapter \
  @google/generative-ai \
  googleapis \
  swr \
  lucide-react \
  date-fns \
  dompurify \
  @types/dompurify

# Install shadcn/ui
npx shadcn-ui@latest init
# Options: Default style, Slate base color, CSS variables: Yes

# Add shadcn/ui components
npx shadcn-ui@latest add button card badge dialog input label select switch textarea toast skeleton

# Install dev dependencies
npm install -D @types/node
```

---

### 🚀 Phase 2: Core Setup (Day 1 Afternoon)

**Step 1 — MongoDB Connection:**

```typescript
// src/lib/mongodb.ts
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define MONGODB_URI in .env.local');
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache;
}

const cached: MongooseCache = global.mongoose || { conn: null, promise: null };
global.mongoose = cached;

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
```

**Step 2 — NextAuth Configuration:**

```typescript
// src/lib/auth.ts
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { connectDB } from './mongodb';
import User from '@/models/User';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: [
            'openid',
            'email',
            'profile',
            'https://www.googleapis.com/auth/gmail.readonly',
            'https://www.googleapis.com/auth/gmail.send',
          ].join(' '),
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.googleId = profile.sub;
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
        token.accessTokenExpires = account.expires_at
          ? account.expires_at * 1000
          : 0;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.googleId = token.googleId as string;
      session.accessToken = token.accessToken as string;
      return session;
    },
    async signIn({ user, account, profile }) {
      if (!user.email) return false;
      try {
        await connectDB();
        await User.findOneAndUpdate(
          { email: user.email },
          {
            email: user.email,
            name: user.name,
            picture: user.image,
            googleId: profile?.sub,
          },
          { upsert: true, new: true }
        );
        return true;
      } catch {
        return false;
      }
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: { strategy: 'jwt' },
});
```

**Step 3 — Route Handler:**

```typescript
// src/app/api/auth/[...nextauth]/route.ts
import { handlers } from '@/lib/auth';
export const { GET, POST } = handlers;
```

**Step 4 — Root Layout:**

```typescript
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SessionProvider } from 'next-auth/react';
import { Toaster } from '@/components/ui/toast';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'VyavsayAssist — AI Business Copilot',
  description: 'Automate your business email with AI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          {children}
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}
```

---

### 🚀 Phase 3: Gmail Integration (Day 2)

**Step 1 — Encryption Utilities:**

```typescript
// src/lib/encryption.ts
import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const KEY = Buffer.from(process.env.ENCRYPTION_KEY!, 'hex');

export function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv.toString('hex'), tag.toString('hex'), encrypted.toString('hex')].join(':');
}

export function decrypt(encryptedData: string): string {
  const [ivHex, tagHex, encryptedHex] = encryptedData.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const tag = Buffer.from(tagHex, 'hex');
  const encrypted = Buffer.from(encryptedHex, 'hex');
  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
  decipher.setAuthTag(tag);
  return decipher.update(encrypted) + decipher.final('utf8');
}
```

**Step 2 — Gmail Service Class:**

```typescript
// src/lib/gmail.ts
import { google } from 'googleapis';
import { decrypt } from './encryption';
import { IUserDocument } from '@/models/User';

export class GmailService {
  private oauth2Client;

  constructor(user: IUserDocument) {
    this.oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID!,
      process.env.GOOGLE_CLIENT_SECRET!,
      `${process.env.NEXTAUTH_URL}/api/auth/callback/google`
    );
    this.oauth2Client.setCredentials({
      access_token: decrypt(user.gmailAccessToken),
      refresh_token: decrypt(user.gmailRefreshToken),
    });
  }

  private get gmail() {
    return google.gmail({ version: 'v1', auth: this.oauth2Client });
  }

  async listMessages(maxResults = 50): Promise<string[]> {
    const res = await this.gmail.users.messages.list({
      userId: 'me',
      maxResults,
      q: 'in:inbox newer_than:7d',
    });
    return res.data.messages?.map((m) => m.id!) ?? [];
  }

  async getMessage(messageId: string) {
    const res = await this.gmail.users.messages.get({
      userId: 'me',
      id: messageId,
      format: 'full',
    });
    return res.data;
  }

  async sendReply(options: {
    to: string;
    subject: string;
    body: string;
    threadId: string;
    inReplyTo?: string;
  }): Promise<string> {
    const message = [
      `To: ${options.to}`,
      `Subject: ${options.subject.startsWith('Re:') ? options.subject : `Re: ${options.subject}`}`,
      `In-Reply-To: ${options.inReplyTo ?? ''}`,
      'Content-Type: text/plain; charset=utf-8',
      '',
      options.body,
    ].join('\n');

    const encoded = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const res = await this.gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encoded,
        threadId: options.threadId,
      },
    });
    return res.data.id!;
  }

  parseEmailBody(payload: any): { text: string; html: string } {
    let text = '';
    let html = '';

    const decodeBase64 = (data: string) =>
      Buffer.from(data.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');

    const extractParts = (parts: any[]) => {
      for (const part of parts) {
        if (part.mimeType === 'text/plain' && part.body?.data) {
          text = decodeBase64(part.body.data);
        } else if (part.mimeType === 'text/html' && part.body?.data) {
          html = decodeBase64(part.body.data);
        } else if (part.parts) {
          extractParts(part.parts);
        }
      }
    };

    if (payload.parts) {
      extractParts(payload.parts);
    } else if (payload.body?.data) {
      text = decodeBase64(payload.body.data);
    }

    return { text, html };
  }
}
```

---

### 🚀 Phase 4: AI Processing (Day 3)

**Step — Process Email Route Handler:**

```typescript
// src/app/api/ai/process/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Email from '@/models/Email';
import Task from '@/models/Task';
import Reply from '@/models/Reply';
import User from '@/models/User';
import { processEmail } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { emailId } = await req.json();
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    const email = await Email.findOne({ _id: emailId, userId: user._id });

    if (!email) {
      return NextResponse.json({ error: 'Email not found' }, { status: 404 });
    }

    const result = await processEmail({ subject: email.subject, body: email.body });

    // Update email with AI results
    email.processed = true;
    email.processedAt = new Date();
    email.summary = result.summary;
    email.category = result.category as any;
    email.priority = result.priority as any;
    await email.save();

    // Save extracted tasks
    const savedTasks = await Promise.all(
      result.tasks.map((t) =>
        Task.create({
          userId: user._id,
          emailId: email._id,
          title: t.title,
          description: t.description,
          category: result.category,
          priority: result.priority,
          dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
          extractedFrom: email.gmailMessageId,
        })
      )
    );

    // Save reply suggestions
    const reply = await Reply.findOneAndUpdate(
      { userId: user._id, emailId: email._id },
      { suggestedReplies: result.replies },
      { upsert: true, new: true }
    );

    return NextResponse.json({
      success: true,
      email: { summary: result.summary, category: result.category, priority: result.priority },
      tasks: savedTasks,
      replies: result.replies,
    });
  } catch (error) {
    console.error('AI process error:', error);
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }
}
```

---

### 🚀 Phase 5: Task Management (Day 4)

**Step — Task Routes:**

```typescript
// src/app/api/tasks/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Task from '@/models/Task';
import User from '@/models/User';

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const user = await User.findOne({ email: session.user.email });

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') ?? '1');
  const limit = parseInt(searchParams.get('limit') ?? '20');
  const filter: Record<string, unknown> = { userId: user._id };

  if (searchParams.get('status')) filter.status = searchParams.get('status');
  if (searchParams.get('priority')) filter.priority = searchParams.get('priority');
  if (searchParams.get('category')) filter.category = searchParams.get('category');

  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .sort({ priority: 1, dueDate: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Task.countDocuments(filter),
  ]);

  return NextResponse.json({
    tasks,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const user = await User.findOne({ email: session.user.email });
  const body = await req.json();

  const task = await Task.create({
    userId: user._id,
    title: body.title,
    description: body.description ?? '',
    category: body.category ?? 'general',
    priority: body.priority ?? 'normal',
    dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
  });

  return NextResponse.json({ task }, { status: 201 });
}
```

---

### 🚀 Phase 6: Reply System & Settings (Day 5)

**Step — Send Reply Route:**

```typescript
// src/app/api/gmail/send/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Email from '@/models/Email';
import Reply from '@/models/Reply';
import User from '@/models/User';
import { GmailService } from '@/lib/gmail';

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.email)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const user = await User.findOne({ email: session.user.email });
  const { emailId, replyText, tone } = await req.json();

  const email = await Email.findOne({ _id: emailId, userId: user._id });
  if (!email) return NextResponse.json({ error: 'Email not found' }, { status: 404 });

  const gmailService = new GmailService(user);
  const sentMessageId = await gmailService.sendReply({
    to: email.from,
    subject: email.subject,
    body: replyText,
    threadId: email.threadId,
  });

  await Reply.findOneAndUpdate(
    { userId: user._id, emailId: email._id },
    {
      selectedReply: tone,
      finalReply: replyText,
      sentViaSystem: true,
      sentAt: new Date(),
      gmailMessageId: sentMessageId,
    }
  );

  return NextResponse.json({ success: true, gmailMessageId: sentMessageId });
}
```

---

### 🚀 Phase 7: Polish & Deploy (Day 6)

**Vercel Deployment Steps:**

1. Push code to GitHub: `git push origin main`
2. Go to [https://vercel.com](https://vercel.com) → **"Add New Project"**
3. Import the GitHub repository
4. Add all environment variables from `.env.local`
5. Update `NEXTAUTH_URL` to your Vercel domain (e.g., `https://vyavsayassist.vercel.app`)
6. Update Google OAuth credentials with new redirect URIs:
   ```
   https://vyavsayassist.vercel.app/api/auth/callback/google
   ```
7. Deploy → verify all features work in production

**Pre-deploy Checklist:**

```bash
# Build check
npm run build

# Lint check
npm run lint

# Verify env variables
printenv | grep -E 'MONGODB|NEXTAUTH|GOOGLE|GEMINI|ENCRYPTION'
```

---

## 9. Acceptance Criteria

### ✅ Authentication

- [ ] Google OAuth login works and redirects to `/dashboard`
- [ ] Session persists across page refreshes (JWT cookie valid)
- [ ] Protected routes (`/dashboard/*`) redirect to `/login` when not authenticated
- [ ] Logout clears session and redirects to home page
- [ ] User record is created/updated in MongoDB on sign-in

### ✅ Gmail Integration

- [ ] Gmail connection OAuth flow completes successfully
- [ ] Gmail access token and refresh token are stored encrypted in MongoDB
- [ ] Email sync fetches last 7 days of emails correctly
- [ ] Email list displays with correct from, subject, date, and preview
- [ ] Email detail view renders email HTML body (sanitized)
- [ ] Pagination/load-more works on email list
- [ ] Duplicate emails are not fetched (upsert logic works)

### ✅ AI Processing

- [ ] "Process with AI" button triggers Gemini processing
- [ ] Summary (2-3 sentences) is generated and displayed
- [ ] Category is correctly assigned from the 5 categories
- [ ] Priority (urgent/normal/low) is correctly detected
- [ ] Tasks are extracted and saved to MongoDB
- [ ] All 3 reply tones (professional, friendly, brief) are generated
- [ ] Total AI processing completes in under 10 seconds
- [ ] Error state shown if Gemini API fails

### ✅ Task Management

- [ ] Task list displays all tasks sorted by priority
- [ ] Filter by status (pending/in_progress/done) works
- [ ] Filter by priority and category works
- [ ] Status toggle (pending → done) updates in real time
- [ ] Edit task dialog pre-fills existing data correctly
- [ ] Delete task removes it from list immediately
- [ ] Create manual task form validates required fields
- [ ] "View Original Email" link navigates to email detail

### ✅ Reply System

- [ ] Copy to Clipboard copies selected tone's reply text
- [ ] Toast notification confirms copy success
- [ ] "Send via Gmail" sends email via Gmail API
- [ ] Sent reply is saved to Reply collection in MongoDB
- [ ] Reply is marked as sent (sentViaSystem: true)
- [ ] Regenerate button re-calls Gemini for a fresh reply
- [ ] Tone selector correctly switches between 3 tones

### ✅ Settings

- [ ] Settings page shows current Gmail connection status
- [ ] Auto-reply toggle saves to MongoDB
- [ ] Default tone selector saves to MongoDB
- [ ] Sync frequency dropdown saves to MongoDB
- [ ] Settings persist after page refresh
- [ ] "Disconnect Gmail" option clears tokens

### ✅ UI/UX

- [ ] Application is responsive (works on 375px mobile, 768px tablet, 1280px desktop)
- [ ] Loading skeletons shown during data fetch
- [ ] Error states displayed with actionable message
- [ ] Empty states shown with helpful CTA
- [ ] Toast notifications for all user actions
- [ ] Priority badges are color-coded (red/blue/gray)
- [ ] Category badges are color-coded by type
- [ ] Page transitions are smooth (no layout shift)

### ✅ Deployment

- [ ] App is deployed and accessible at Vercel URL
- [ ] All environment variables are set in Vercel
- [ ] OAuth redirect URIs updated for production domain
- [ ] Production site works end-to-end (sign in → sync → process → task → reply)
- [ ] No console errors in production
- [ ] MongoDB Atlas IP whitelist allows Vercel IPs (or `0.0.0.0/0`)

---

## 10. MVP Feature Scope

### ✅ IN SCOPE (Must Have)

| Feature | Description |
|---------|-------------|
| Google OAuth authentication | Sign in with Google, session management |
| Gmail connection & sync | Connect Gmail, fetch inbox emails |
| Email list with filters | Paginated list, search, filter by category/priority |
| AI processing — Summary | 2-3 sentence email summary |
| AI processing — Category | Classify into 5 business categories |
| AI processing — Priority | Detect urgent/normal/low |
| AI processing — Tasks | Extract actionable items from email |
| AI processing — Replies | Generate 3 tone variations |
| Task management dashboard | View, create, edit, delete, filter tasks |
| Reply suggestions | Display, select, and copy 3 tones |
| Send via Gmail API | Send selected reply directly from app |
| User settings | Auto-reply toggle, default tone, sync frequency |
| 30-day data retention | Auto-delete emails older than 30 days (TTL index) |

### ❌ OUT OF SCOPE (Future Enhancements)

| Feature | Reason Excluded |
|---------|-----------------|
| WhatsApp integration | Requires Business API approval |
| Multi-user / team support | Complex permissions, out of hackathon scope |
| Analytics dashboard | Nice-to-have, not core functionality |
| Email templates library | Lower priority, can be manual |
| Google Calendar integration | Separate API, out of time |
| Bulk email processing | Rate limiting complexity |
| Email attachment parsing | Complex parsing, storage requirements |
| Rich text email editor | Heavy library, overkill for MVP |
| Email threading view | Complex UI, not needed for MVP |
| Mobile app (React Native) | Separate codebase |
| Browser extension | Separate project |

---

## 11. Common Issues & Solutions

### 🔧 NextAuth Session Issues

**Symptom:** Session is undefined or user is redirected to login despite being signed in.

**Solutions:**
1. Verify `NEXTAUTH_SECRET` is set and at least 32 characters:
   ```bash
   openssl rand -base64 32
   ```
2. Ensure `NEXTAUTH_URL` matches the exact origin:
   - Development: `http://localhost:3000` (no trailing slash)
   - Production: `https://your-app.vercel.app`
3. Check cookie settings — in production, cookies require HTTPS. Ensure your Vercel deployment has a valid SSL certificate.
4. Wrap your components with `<SessionProvider>` in root `layout.tsx`.
5. For App Router, use `auth()` from `@/lib/auth`, not `useSession()` in Server Components.

---

### 🔧 MongoDB Connection Issues

**Symptom:** `MongoServerSelectionError: connection timed out`

**Solutions:**
1. **IP Whitelist:** Go to MongoDB Atlas → Network Access → Add `0.0.0.0/0` for development. For Vercel, add Vercel's IP ranges or use `0.0.0.0/0`.
2. **Connection String:** Ensure the format is correct:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/vyavsayassist?retryWrites=true&w=majority
   ```
   - No spaces around `=` in `.env.local`
   - Password must be URL-encoded (replace `@` with `%40`, `#` with `%23`)
3. **Singleton Pattern:** Always use the cached connection from `src/lib/mongodb.ts`. Never create a new `mongoose.connect()` call in route handlers.

---

### 🔧 Gmail API Quota Issues

**Symptom:** `Error 429: Rate Limit Exceeded`

**Solutions:**
1. **Check Quota:** Go to Google Cloud Console → APIs & Services → Gmail API → Quotas & System Limits.
2. **Free Tier Limits:** Gmail API allows 1 billion units/day; standard operations are cheap (message list = 5 units, get message = 5 units).
3. **Implement Exponential Backoff:**
   ```typescript
   async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
     for (let i = 0; i < retries; i++) {
       try {
         return await fn();
       } catch (err: any) {
         if (err.code === 429 && i < retries - 1) {
           await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, i)));
         } else throw err;
       }
     }
     throw new Error('Max retries exceeded');
   }
   ```
4. **Sync Frequency:** Default to 30-minute sync intervals to stay well within quota.

---

### 🔧 Gemini API Errors

**Symptom:** `Error 400: API key not valid` or `Error 429`

**Solutions:**
1. **Validate API Key:** Ensure `GEMINI_API_KEY` starts with `AIzaSy` and is active in Google AI Studio.
2. **Rate Limiting:** Free tier allows 15 RPM. Batch prompts using `Promise.all()` to run parallel calls efficiently (summary + category + priority + tasks all at once).
3. **Token Length:** Email body may be too long. Truncate to first 3000 characters for the prompt:
   ```typescript
   const truncatedBody = email.body.slice(0, 3000);
   ```
4. **JSON Parsing:** When Gemini returns JSON, strip markdown code fences:
   ```typescript
   const cleanJson = raw.replace(/```json\n?|```/g, '').trim();
   const tasks = JSON.parse(cleanJson);
   ```

---

### 🔧 TypeScript Build Errors

**Symptom:** `Type 'X' is not assignable to type 'Y'`

**Common Fixes:**

1. **NextAuth Session Types** — augment the session interface:
   ```typescript
   // src/types/next-auth.d.ts
   import { DefaultSession } from 'next-auth';
   declare module 'next-auth' {
     interface Session {
       user: { googleId: string } & DefaultSession['user'];
       accessToken: string;
     }
   }
   ```

2. **Mongoose Document Types** — use `lean()` for plain objects:
   ```typescript
   const task = await Task.findById(id).lean();
   // Now task is a plain object, not a Mongoose Document
   ```

3. **Missing `@types` packages:**
   ```bash
   npm install -D @types/node @types/react @types/react-dom
   ```

4. **Import Path Aliases** — ensure `tsconfig.json` has:
   ```json
   {
     "compilerOptions": {
       "paths": { "@/*": ["./src/*"] }
     }
   }
   ```

---

### 🔧 OAuth Redirect Problems

**Symptom:** `redirect_uri_mismatch` error from Google

**Solutions:**
1. Open Google Cloud Console → APIs & Services → Credentials → your OAuth Client
2. Add the **exact** URIs (no trailing slash):
   - Development: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://your-app.vercel.app/api/auth/callback/google`
3. Changes may take up to 5 minutes to propagate.
4. Ensure `NEXTAUTH_URL` in `.env.local` exactly matches the origin in Google Console.
5. For Vercel preview deployments, add the preview URL pattern to Google OAuth or use a custom domain.

---

## 12. Resources & Documentation

### 📚 Core Framework

| Resource | URL |
|----------|-----|
| Next.js 14 Documentation | [https://nextjs.org/docs](https://nextjs.org/docs) |
| Next.js App Router | [https://nextjs.org/docs/app](https://nextjs.org/docs/app) |
| Next.js API Routes | [https://nextjs.org/docs/app/building-your-application/routing/route-handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) |
| TypeScript Handbook | [https://www.typescriptlang.org/docs/handbook/](https://www.typescriptlang.org/docs/handbook/) |

### 📚 Authentication

| Resource | URL |
|----------|-----|
| NextAuth.js v5 Documentation | [https://authjs.dev](https://authjs.dev) |
| NextAuth Google Provider | [https://authjs.dev/reference/core/providers/google](https://authjs.dev/reference/core/providers/google) |
| NextAuth App Router Guide | [https://authjs.dev/getting-started/migrating-to-v5](https://authjs.dev/getting-started/migrating-to-v5) |

### 📚 Gmail & Google APIs

| Resource | URL |
|----------|-----|
| Gmail API Reference | [https://developers.google.com/gmail/api/reference/rest](https://developers.google.com/gmail/api/reference/rest) |
| Gmail API Node.js Guide | [https://developers.google.com/gmail/api/quickstart/nodejs](https://developers.google.com/gmail/api/quickstart/nodejs) |
| Google OAuth 2.0 | [https://developers.google.com/identity/protocols/oauth2](https://developers.google.com/identity/protocols/oauth2) |
| Google Cloud Console | [https://console.cloud.google.com](https://console.cloud.google.com) |
| googleapis npm package | [https://www.npmjs.com/package/googleapis](https://www.npmjs.com/package/googleapis) |

### 📚 AI (Gemini)

| Resource | URL |
|----------|-----|
| Gemini API Documentation | [https://ai.google.dev/docs](https://ai.google.dev/docs) |
| Google AI Studio | [https://aistudio.google.com](https://aistudio.google.com) |
| Gemini API Node.js SDK | [https://www.npmjs.com/package/@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai) |
| Gemini Model Reference | [https://ai.google.dev/gemini-api/docs/models/gemini](https://ai.google.dev/gemini-api/docs/models/gemini) |

### 📚 Database

| Resource | URL |
|----------|-----|
| MongoDB Atlas | [https://cloud.mongodb.com](https://cloud.mongodb.com) |
| Mongoose Documentation | [https://mongoosejs.com/docs/](https://mongoosejs.com/docs/) |
| Mongoose with TypeScript | [https://mongoosejs.com/docs/typescript.html](https://mongoosejs.com/docs/typescript.html) |
| MongoDB Node.js Driver | [https://www.mongodb.com/docs/drivers/node/current/](https://www.mongodb.com/docs/drivers/node/current/) |

### 📚 UI Libraries

| Resource | URL |
|----------|-----|
| Tailwind CSS | [https://tailwindcss.com/docs](https://tailwindcss.com/docs) |
| shadcn/ui Components | [https://ui.shadcn.com/docs](https://ui.shadcn.com/docs) |
| shadcn/ui Component List | [https://ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components) |
| Lucide React Icons | [https://lucide.dev/icons](https://lucide.dev/icons) |

### 📚 State Management & Data Fetching

| Resource | URL |
|----------|-----|
| SWR Documentation | [https://swr.vercel.app](https://swr.vercel.app) |
| SWR API Reference | [https://swr.vercel.app/docs/api](https://swr.vercel.app/docs/api) |
| React Context API | [https://react.dev/reference/react/createContext](https://react.dev/reference/react/createContext) |

### 📚 Deployment

| Resource | URL |
|----------|-----|
| Vercel Platform | [https://vercel.com/docs](https://vercel.com/docs) |
| Vercel Environment Variables | [https://vercel.com/docs/concepts/projects/environment-variables](https://vercel.com/docs/concepts/projects/environment-variables) |
| Vercel Next.js Deployment | [https://vercel.com/docs/frameworks/nextjs](https://vercel.com/docs/frameworks/nextjs) |

---

> 📝 **This PRD is the single source of truth for the VyavsayAssist project.**
> All implementation decisions should reference this document.
> Keep this document updated as the project evolves during the hackathon.
