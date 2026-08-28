import ScrollReveal from './ScrollReveal';
import WaitlistForm from './WaitlistForm';

export default function WaitlistSection() {
  return (
    <section id="waitlist" className="px-6 py-16">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 px-8 py-12 sm:px-12 sm:py-14 relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.25), transparent 40%)',
            }}
          />

          <div className="relative max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1] mb-4">
              Sua loja recompra sozinha. Você só precisa entrar na fila.
            </h2>
            <p className="text-blue-50 text-base mb-6">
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
