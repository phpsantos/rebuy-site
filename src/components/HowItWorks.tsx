import { Smartphone, Users, Zap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const STEPS = [
  {
    icon: Smartphone,
    step: '01',
    title: 'Conecte seu WhatsApp',
    description: 'Integração com o número que sua loja já usa. Sem trocar de aparelho, sem app novo para o cliente instalar.',
  },
  {
    icon: Users,
    step: '02',
    title: 'Seus clientes entram automaticamente',
    description: 'Cada venda registrada já alimenta a base. A Rebuy identifica sozinha quem comprou, quando e quanto.',
  },
  {
    icon: Zap,
    step: '03',
    title: 'Campanhas rodam sozinhas',
    description: 'Defina as regras uma vez — "30 dias sem comprar", "aniversário", "cliente VIP" — e deixe funcionando em segundo plano.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 px-6 bg-cream">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-coral mb-3">Como funciona</p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] max-w-2xl mb-14">
            Do WhatsApp da loja ao cliente de volta no balcão
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-10">
          {STEPS.map(({ icon: Icon, step, title, description }, i) => (
            <ScrollReveal key={step} delay={i * 120}>
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-display text-4xl text-coral/25">{step}</span>
                  <div className="h-11 w-11 rounded-full bg-mint flex items-center justify-center">
                    <Icon className="h-5 w-5 text-coral" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-ink mb-2">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
