import Image from 'next/image';
import { getAppUrl } from '@/lib/api';

export default function Footer() {
  return (
    <footer className="px-6 py-10 bg-cream border-t border-line">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Image src="/logos/rebuy-icon-light.svg" alt="Rebuy" width={20} height={17} />
          <span className="font-display text-lg text-ink">rebuy</span>
          <span className="text-muted text-sm ml-2">
            © {new Date().getFullYear()} — recorrência para o varejo
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-ink/70">
          <a href={getAppUrl()} className="hover:text-coral transition">
            Já sou cliente
          </a>
          <a href="/privacy" className="hover:text-coral transition">
            Privacidade
          </a>
          <a href="/terms" className="hover:text-coral transition">
            Termos de uso
          </a>
          <a href="/data-deletion" className="hover:text-coral transition">
            Exclusão de dados
          </a>
          <a href="mailto:contato@rebuydigital.com" className="hover:text-coral transition">
            contato@rebuydigital.com
          </a>
        </div>
      </div>
    </footer>
  );
}
