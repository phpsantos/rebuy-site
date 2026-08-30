import { Check, Zap, Star, Crown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PLANS = [
  {
    icon: Zap,
    name: 'Starter',
    price: 79,
    tagline: 'Comece a trazer clientes de volta',
    highlighted: false,
    features: [
      'Dashboard básico de clientes',
      'Até 300 clientes cadastrados',
      '1 campanha por mês',
      'Relatório simples de retorno',
    ],
  },
  {
    icon: Star,
    name: 'Pro',
    price: 179,
    tagline: 'Para quem quer fidelizar de verdade',
    highlighted: true,
    features: [
      'Clientes ilimitados',
      'Segmentação por frequência e ticket',
      'Campanhas ilimitadas e agendadas',
      'Relatório detalhado de retorno',
    ],
  },
  {
    icon: Crown,
    name: 'Premium',
    price: 499,
    tagline: 'Marketing inteligente com IA',
    highlighted: false,
    features: [
      'Tudo do Pro',
      'IA sugere campanhas e melhor horário',
      'Projeção de LTV e ranking VIP',
      'Consultoria trimestral',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="planos" className="py-24 px-6 bg-mint">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-coral mb-3">Planos</p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] max-w-2xl mb-4">
            Um plano pra cada tamanho de loja
          </h2>
          <p className="text-ink/60 max-w-lg mb-14">
            Todos os planos entram em operação assim que a lista de espera abrir. Preços de lançamento.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(({ icon: Icon, name, price, tagline, highlighted, features }, i) => (
            <ScrollReveal key={name} delay={i * 100}>
              <div
                className={`relative h-full flex flex-col rounded-[2rem] px-7 pt-8 pb-7 transition ${
                  highlighted ? 'bg-forest text-white' : 'bg-white text-ink'
                }`}
              >
                {highlighted && (
                  <span className="absolute -top-3 left-7 text-[11px] font-bold bg-coral text-white px-3 py-1 rounded-full">
                    MAIS ESCOLHIDO
                  </span>
                )}
                <div
                  className={`h-11 w-11 rounded-full flex items-center justify-center mb-4 ${
                    highlighted ? 'bg-white/10' : 'bg-mint'
                  }`}
                >
                  <Icon className="h-5 w-5 text-coral" />
                </div>
                <h3 className="font-display text-2xl uppercase">{name}</h3>
                <p className={`text-sm mb-4 ${highlighted ? 'text-white/60' : 'text-muted'}`}>
                  {tagline}
                </p>
                <p className="mb-6">
                  <span className="font-display text-4xl">R${price}</span>
                  <span className={`text-sm ${highlighted ? 'text-white/50' : 'text-muted'}`}>
                    /mês
                  </span>
                </p>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-coral flex-shrink-0 mt-0.5" />
                      <span className={highlighted ? 'text-white/80' : 'text-ink/80'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`text-center text-sm font-bold py-3 rounded-full transition ${
                    highlighted
                      ? 'bg-coral text-white hover:bg-coral-deep'
                      : 'bg-ink text-white hover:bg-coral'
                  }`}
                >
                  Entrar na lista
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
