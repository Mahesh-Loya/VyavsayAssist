'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Toast {
  id: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive' | 'success';
}

interface ToastContextValue {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return {
    toast: ctx.addToast,
    toasts: ctx.toasts,
    dismiss: ctx.removeToast,
  };
}

let globalToast: ((t: Omit<Toast, 'id'>) => void) | null = null;

export function setGlobalToast(fn: (t: Omit<Toast, 'id'>) => void) {
  globalToast = fn;
}

export function toast(t: Omit<Toast, 'id'>) {
  if (globalToast) globalToast(t);
}

function ToastItem({ t, onRemove }: { t: Toast; onRemove: () => void }) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-lg border p-4 shadow-lg transition-all',
        t.variant === 'destructive'
          ? 'border-red-200 bg-red-50 text-red-900'
          : t.variant === 'success'
            ? 'border-green-200 bg-green-50 text-green-900'
            : 'border-slate-200 bg-white text-slate-900'
      )}
    >
      <div className="flex-1 text-sm">
        {t.title && <p className="font-semibold">{t.title}</p>}
        {t.description && <p className="text-slate-600">{t.description}</p>}
      </div>
      <button onClick={onRemove} className="shrink-0 opacity-60 hover:opacity-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

function ToasterInner() {
  const { toasts, dismiss, toast: addToast } = useToast();

  React.useEffect(() => {
    setGlobalToast(addToast);
  }, [addToast]);

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex max-h-screen w-full max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} t={t} onRemove={() => dismiss(t.id)} />
      ))}
    </div>
  );
}

export function Toaster() {
  return (
    <ToastProvider>
      <ToasterInner />
    </ToastProvider>
  );
}
