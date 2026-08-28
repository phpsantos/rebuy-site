import { MessageCircle, Filter, Ticket, LineChart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PROPS = [
  {
    icon: MessageCircle,
    title: 'Campanhas automáticas de WhatsApp',
    description:
      'Configure uma vez e deixe a Rebuy avisar clientes inativos, aniversariantes e quem comprou há X dias — sem precisar disparar mensagem manualmente.',
  },
  {
    icon: Filter,
    title: 'Segmentação por comportamento',
    description:
      'Filtre por frequência de compra, ticket médio e última visita. Fale com quem está prestes a sumir, não com toda a sua base de uma vez.',
  },
  {
    icon: Ticket,
    title: 'Cupons que rastreiam retorno',
    description:
      'Cada cupom enviado é rastreado até a venda. Você sabe exatamente quantos clientes voltaram por causa de cada campanha.',
  },
  {
    icon: LineChart,
    title: 'Dashboard de recorrência',
    description:
      'Taxa de retorno, receita gerada por campanha e quem está prestes a virar cliente inativo — tudo num painel só, sem planilha.',
  },
];

export default function ValueProps() {
  return (
    <section id="produto" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="text-sm font-semibold text-blue-400 mb-2">Proposta de valor</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mb-10">
            Tudo que você precisa para transformar clientes ocasionais em clientes fiéis
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {PROPS.map(({ icon: Icon, title, description }, i) => (
            <ScrollReveal key={title} delay={i * 80}>
              <div className="h-full p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.05] transition">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-blue-400" />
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
