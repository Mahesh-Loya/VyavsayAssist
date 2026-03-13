import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';
import { Bot, Mail, CheckSquare, Zap } from 'lucide-react';

export default async function Home() {
  const session = await auth();
  if (session?.user) {
    redirect('/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg">
            <Bot className="h-9 w-9 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">VyavsayAssist</h1>
          <p className="mt-2 text-slate-500">AI Business Copilot for your inbox</p>
        </div>

        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-center text-xl font-semibold text-slate-900">
            Get Started
          </h2>
          <GoogleSignInButton />

          <div className="mt-6 space-y-3">
            {[
              { icon: Mail, text: 'Sync & organize your Gmail inbox' },
              { icon: Zap, text: 'AI-powered email summarization' },
              { icon: CheckSquare, text: 'Auto-extract tasks from emails' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-slate-500">
                <Icon className="h-4 w-4 shrink-0 text-blue-500" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
