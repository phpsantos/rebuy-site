import Image from 'next/image';
import { getAppUrl } from '@/lib/api';

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Image src="/logos/rebuy-icon-dark.svg" alt="Rebuy" width={22} height={19} />
          <span className="font-bold text-white text-sm">Rebuy</span>
          <span className="text-slate-500 text-sm ml-2">
            © {new Date().getFullYear()} — recorrência para o varejo
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm text-slate-400">
          <a href={getAppUrl()} className="hover:text-white transition">
            Já sou cliente
          </a>
          <a href="mailto:contato@rebuydigital.com" className="hover:text-white transition">
            contato@rebuydigital.com
          </a>
        </div>
      </div>
    </footer>
  );
}
