function getApiBase(): string {
  return (
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    'http://localhost:3333'
  );
}

export function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
}

export async function joinWaitlist(data: {
  email: string;
  name?: string;
  company_name?: string;
  source?: string;
}): Promise<void> {
  const base = getApiBase();
  const res = await fetch(`${base}/api/waitlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Erro ao entrar na lista de espera' }));
    throw new Error(err.message || 'Erro ao entrar na lista de espera');
  }
}
