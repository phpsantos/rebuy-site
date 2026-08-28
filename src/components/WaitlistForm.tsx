'use client';

import { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { joinWaitlist } from '@/lib/api';

export default function WaitlistForm({
  source,
  variant = 'dark',
}: {
  source: string;
  variant?: 'dark' | 'light';
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      await joinWaitlist({ email, source });
      setStatus('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo deu errado. Tente novamente.');
      setStatus('error');
    }
  };

  const isLight = variant === 'light';

  if (status === 'done') {
    return (
      <div
        className={`flex items-center gap-2 text-sm font-medium ${
          isLight ? 'text-slate-900' : 'text-white'
        }`}
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full ${
            isLight ? 'bg-slate-900 text-white' : 'bg-emerald-400 text-slate-950'
          }`}
        >
          <Check className="h-3.5 w-3.5" />
        </span>
        Você está na lista! Avisaremos assim que abrir.
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          className={`flex-1 px-4 py-3 rounded-xl text-sm outline-none transition ${
            isLight
              ? 'bg-white text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:border-slate-900'
              : 'bg-white/5 text-white placeholder:text-slate-500 border border-white/10 focus:border-blue-400 focus:bg-white/10'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition disabled:opacity-60 ${
            isLight
              ? 'bg-slate-900 text-white hover:bg-slate-800'
              : 'bg-blue-500 text-white hover:bg-blue-400'
          }`}
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Entrar na lista
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
      {status === 'error' && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}
