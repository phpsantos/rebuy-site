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
    <section id="planos" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="text-sm font-semibold text-blue-400 mb-2">Planos</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mb-3">
            Um plano para cada tamanho de loja
          </h2>
          <p className="text-slate-400 max-w-lg mb-10">
            Todos os planos entram em operação assim que a lista de espera abrir. Preços de lançamento.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map(({ icon: Icon, name, price, tagline, highlighted, features }, i) => (
            <ScrollReveal key={name} delay={i * 100}>
              <div
                className={`h-full flex flex-col p-6 rounded-2xl border transition ${
                  highlighted
                    ? 'bg-blue-500/[0.07] border-blue-400/40'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                {highlighted && (
                  <span className="self-start mb-3 text-xs font-semibold bg-blue-500 text-white px-2.5 py-1 rounded-full">
                    Mais popular
                  </span>
                )}
                <div className="h-9 w-9 rounded-xl bg-white/5 flex items-center justify-center mb-3">
                  <Icon className="h-4 w-4 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">{name}</h3>
                <p className="text-sm text-slate-400 mb-3">{tagline}</p>
                <p className="mb-5">
                  <span className="text-2xl font-extrabold text-white">R${price}</span>
                  <span className="text-sm text-slate-500">/mês</span>
                </p>
                <ul className="space-y-2 mb-5 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`text-center text-sm font-semibold py-2.5 rounded-xl transition ${
                    highlighted
                      ? 'bg-blue-500 text-white hover:bg-blue-400'
                      : 'bg-white/10 text-white hover:bg-white/20'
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
