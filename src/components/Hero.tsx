import WaitlistForm from './WaitlistForm';
import PhoneMockup from './PhoneMockup';

export default function Hero() {
  return (
    <section id="topo" className="relative bg-forest text-white pt-32 pb-20 px-6 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(900px circle at 15% 0%, rgba(255,90,54,0.18), transparent 60%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <p className="eyebrow text-coral mb-4">Lista de espera aberta · vagas por loja</p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] mb-6">
            Faça seus clientes
            <br />
            <span className="text-coral">voltarem a comprar</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-md mb-8 leading-relaxed">
            A Rebuy transforma sua base de clientes em recorrência: campanhas
            automáticas de WhatsApp, cupons e um dashboard que mostra quem
            volta — e quem você está perdendo.
          </p>

          <WaitlistForm source="hero" />
          <p className="mt-3 text-xs text-white/40 font-semibold">
            SEM CARTÃO DE CRÉDITO · AVISAMOS QUANDO SUA VAGA ABRIR
          </p>
        </div>

        <PhoneMockup />
      </div>
    </section>
  );
}
