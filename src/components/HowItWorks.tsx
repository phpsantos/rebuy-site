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
    <section id="como-funciona" className="py-16 px-6 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="text-sm font-semibold text-blue-400 mb-2">Como funciona</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mb-10">
            Do WhatsApp da sua loja ao cliente de volta no balcão
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map(({ icon: Icon, step, title, description }, i) => (
            <ScrollReveal key={step} delay={i * 120}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-extrabold text-white/10">{step}</span>
                  <div className="h-9 w-9 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-blue-400" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
