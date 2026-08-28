import { Sparkles } from 'lucide-react';
import WaitlistForm from './WaitlistForm';
import ChatMockup from './ChatMockup';

export default function Hero() {
  return (
    <section id="topo" className="relative pt-28 pb-16 px-6 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] opacity-40"
        style={{
          background:
            'radial-gradient(600px circle at 50% 0%, rgba(59,130,246,0.25), transparent 70%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            Lista de espera aberta
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mb-4">
            Faça seus clientes
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              voltarem a comprar
            </span>
          </h1>

          <p className="text-base text-slate-400 max-w-lg mb-6 leading-relaxed">
            A Rebuy transforma sua base de clientes em recorrência: campanhas
            automáticas de WhatsApp, cupons e um dashboard que mostra quem
            volta — e quem você está perdendo.
          </p>

          <WaitlistForm source="hero" />
          <p className="mt-3 text-xs text-slate-500">
            Sem cartão de crédito. Avisaremos assim que sua vaga abrir.
          </p>
        </div>

        <ChatMockup />
      </div>
    </section>
  );
}
