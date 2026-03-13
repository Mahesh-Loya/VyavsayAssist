'use client';

import { useState } from 'react';
import { useGmailStatus } from '@/hooks/useGmailStatus';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/toast';
import useSWR from 'swr';
import { Wifi, WifiOff, Loader2, Settings as SettingsIcon } from 'lucide-react';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface Settings {
  autoReplyEnabled: boolean;
  defaultTone: 'professional' | 'friendly' | 'brief';
  syncFrequency: number;
}

export default function SettingsPage() {
  const { connected, email: gmailEmail, isLoading: statusLoading } = useGmailStatus();
  const { data, mutate } = useSWR<{ settings: Settings }>('/api/user/settings', fetcher);
  const [saving, setSaving] = useState(false);

  const settings = data?.settings ?? {
    autoReplyEnabled: false,
    defaultTone: 'professional',
    syncFrequency: 30,
  };

  const handleSave = async (updates: Partial<Settings>) => {
    setSaving(true);
    try {
      const res = await fetch('/api/user/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        mutate();
        toast({ title: 'Settings saved', variant: 'success' });
      } else {
        toast({ title: 'Failed to save', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Error saving settings', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Settings</h2>
        <p className="text-sm text-slate-500">Manage your preferences</p>
      </div>

      {/* Gmail Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            Gmail Connection
          </CardTitle>
          <CardDescription>Your Gmail sync status</CardDescription>
        </CardHeader>
        <CardContent>
          {statusLoading ? (
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" /> Checking...
            </div>
          ) : connected ? (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                <Wifi className="h-4 w-4" /> Connected
              </span>
              <span className="text-sm text-slate-500">{gmailEmail}</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                <WifiOff className="h-4 w-4" /> Not Connected
              </span>
              <p className="text-sm text-slate-500">
                Sign out and sign in again to reconnect Gmail.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reply Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <SettingsIcon className="h-4 w-4" /> Reply Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-reply">Auto Reply</Label>
              <p className="text-xs text-slate-500">Automatically send AI-generated replies</p>
            </div>
            <Switch
              id="auto-reply"
              checked={settings.autoReplyEnabled}
              onCheckedChange={(checked) => handleSave({ autoReplyEnabled: checked })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="default-tone">Default Reply Tone</Label>
            <select
              id="default-tone"
              value={settings.defaultTone}
              onChange={(e) =>
                handleSave({ defaultTone: e.target.value as Settings['defaultTone'] })
              }
              className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="professional">👔 Professional</option>
              <option value="friendly">😊 Friendly</option>
              <option value="brief">⚡ Brief</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sync-frequency">Sync Frequency (minutes)</Label>
            <select
              id="sync-frequency"
              value={settings.syncFrequency}
              onChange={(e) => handleSave({ syncFrequency: Number(e.target.value) })}
              className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={15}>Every 15 minutes</option>
              <option value={30}>Every 30 minutes</option>
              <option value={60}>Every hour</option>
              <option value={120}>Every 2 hours</option>
            </select>
          </div>

          {saving && (
            <p className="flex items-center gap-1 text-sm text-slate-400">
              <Loader2 className="h-3 w-3 animate-spin" /> Saving...
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
