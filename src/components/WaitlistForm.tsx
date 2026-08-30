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

  const solid = variant === 'light';

  if (status === 'done') {
    return (
      <div className="flex items-center gap-2 text-sm font-semibold text-white">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-coral text-white">
          <Check className="h-3.5 w-3.5" />
        </span>
        Você está na lista! Avisaremos assim que abrir.
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          className={`flex-1 px-4 py-3.5 rounded-full text-sm outline-none transition ${
            solid
              ? 'bg-white text-ink placeholder:text-ink/40 focus:ring-2 focus:ring-coral'
              : 'bg-white/10 text-white placeholder:text-white/40 border border-white/20 focus:border-coral focus:bg-white/15'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-coral text-white hover:bg-coral-deep transition disabled:opacity-60"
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
      {status === 'error' && <p className="mt-2 text-sm text-coral">{error}</p>}
    </div>
  );
}
