import Image from 'next/image';
import { MessageCircle, Filter, Ticket, LineChart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

type Capsule =
  | { type: 'icon'; icon: typeof MessageCircle; label: string }
  | { type: 'photo'; src: string; alt: string; wide?: boolean };

const CAPSULES: Capsule[] = [
  { type: 'photo', src: '/photos/florist-1.jpg', alt: 'Dona de floricultura usando o celular' },
  { type: 'icon', icon: MessageCircle, label: 'WhatsApp automático' },
  { type: 'photo', src: '/photos/gourmet-owner.jpg', alt: 'Dono de empório atendendo pelo celular' },
  {
    type: 'photo',
    src: '/photos/souvenir-owner.jpg',
    alt: 'Dono de loja sorrindo ao ver o celular',
    wide: true,
  },
  { type: 'icon', icon: Filter, label: 'Segmentação inteligente' },
  { type: 'photo', src: '/photos/clothing-owner.jpg', alt: 'Dona de loja de roupas com tablet' },
  { type: 'photo', src: '/photos/bakery-owner.jpg', alt: 'Confeiteira conferindo pedido no celular' },
  { type: 'icon', icon: Ticket, label: 'Cupom rastreável' },
  { type: 'photo', src: '/photos/salon-owner.jpg', alt: 'Dona de salão de beleza sorrindo' },
  {
    type: 'photo',
    src: '/photos/bar-owner.jpg',
    alt: 'Dona de bar comemorando ao telefone',
    wide: true,
  },
  { type: 'icon', icon: LineChart, label: 'Dashboard de retorno' },
  { type: 'photo', src: '/photos/candle-maker.jpg', alt: 'Artesã fotografando produtos pro celular' },
];

export default function ValueProps() {
  return (
    <section id="produto" className="py-24 px-6 bg-mint">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-coral mb-3">O que você ganha</p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] max-w-2xl mb-4">
            Tudo que sua loja precisa pra fidelizar de verdade
          </h2>
          <p className="text-ink/60 max-w-lg mb-12 text-base leading-relaxed">
            Campanhas automáticas, cupons rastreados e um dashboard de
            recorrência — pensado pro dono de loja, não pro time de marketing.
          </p>
        </ScrollReveal>

        <div className="flex flex-wrap gap-3">
          {CAPSULES.map((c, i) => (
            <ScrollReveal key={i} delay={(i % 6) * 60}>
              {c.type === 'icon' ? (
                <div className="h-24 w-60 sm:w-64 rounded-full bg-white flex items-center gap-3 pl-3 pr-5">
                  <div className="h-14 w-14 rounded-full bg-coral/10 flex items-center justify-center flex-shrink-0">
                    <c.icon className="h-6 w-6 text-coral" />
                  </div>
                  <span className="font-semibold text-ink text-[15px] leading-snug">
                    {c.label}
                  </span>
                </div>
              ) : (
                <div
                  className={`relative h-24 ${c.wide ? 'w-48' : 'w-24'} rounded-[1.75rem] overflow-hidden`}
                >
                  <Image src={c.src} alt={c.alt} fill sizes="200px" className="object-cover" />
                </div>
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
