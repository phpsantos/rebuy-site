'use client';

import { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';

const STORAGE_KEY = 'rebuy_cookie_consent';

type Consent = 'accepted' | 'rejected';

export function getCookieConsent(): Consent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return (JSON.parse(raw)?.choice as Consent) ?? null;
  } catch {
    return null;
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getCookieConsent() === null);
  }, []);

  function choose(choice: Consent) {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, at: new Date().toISOString() }),
      );
    } catch {
      // localStorage indisponível (modo privado, etc.) — apenas some o banner
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6 cookie-banner-enter">
      <div className="max-w-3xl mx-auto bg-forest text-white rounded-2xl shadow-[0_20px_50px_rgba(15,35,24,0.35)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
          <Cookie className="h-5 w-5 text-coral" />
        </div>

        <p className="text-sm text-white/70 leading-relaxed flex-1">
          Usamos cookies para melhorar sua experiência no site e entender como ele é usado. Você
          pode aceitar ou recusar os cookies não essenciais a qualquer momento. Saiba mais na
          nossa{' '}
          <a href="/privacy" className="text-white font-semibold underline hover:text-coral transition">
            Política de Privacidade
          </a>
          .
        </p>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => choose('rejected')}
            className="text-sm font-semibold text-white/70 hover:text-white transition px-4 py-2.5 rounded-full"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="text-sm font-bold bg-coral text-white px-5 py-2.5 rounded-full hover:bg-coral-deep transition flex-shrink-0"
          >
            Aceitar cookies
          </button>
        </div>
      </div>
    </div>
  );
}
