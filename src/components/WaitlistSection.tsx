import Image from 'next/image';
import ScrollReveal from './ScrollReveal';
import WaitlistForm from './WaitlistForm';

export default function WaitlistSection() {
  return (
    <section id="waitlist" className="px-6 py-24 bg-cream">
      <ScrollReveal>
        <div className="relative max-w-5xl mx-auto rounded-[2.5rem] bg-forest text-white px-8 py-16 sm:px-16 sm:py-20 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(700px circle at 85% 15%, rgba(255,90,54,0.2), transparent 60%)',
            }}
          />

          <div
            aria-hidden
            className="hidden lg:block absolute right-14 top-14 h-24 w-24 rounded-[1.5rem] overflow-hidden rotate-3 shadow-2xl"
          >
            <Image src="/photos/bar-owner.jpg" alt="" fill sizes="100px" className="object-cover" />
          </div>

          <div className="relative max-w-xl">
            <p className="eyebrow text-coral mb-4">Vaga garantida</p>
            <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] mb-5">
              Sua loja recompra sozinha. Você só precisa entrar na fila.
            </h2>
            <p className="text-white/70 text-base mb-8 leading-relaxed">
              Estamos abrindo acesso aos poucos, loja por loja, para garantir
              onboarding de qualidade. Deixe seu e-mail e avisamos assim que
              sua vaga estiver liberada.
            </p>
            <WaitlistForm source="cta-block" variant="light" />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
