import { ArrowLeft, Video, Phone, MoreVertical, Mic, Plus, Check, CheckCheck } from 'lucide-react';

function Bubble({
  text,
  time,
  outgoing,
  read,
}: {
  text: string;
  time: string;
  outgoing?: boolean;
  read?: boolean;
}) {
  return (
    <div className={`flex ${outgoing ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-lg px-2.5 py-1.5 text-[13px] leading-snug shadow-sm ${
          outgoing ? 'bg-[#DCF8C6] rounded-tr-none' : 'bg-white rounded-tl-none'
        }`}
      >
        <p className="text-[#111b21]">{text}</p>
        <div className="flex items-center justify-end gap-1 mt-0.5 text-[10px] text-[#667781]">
          {time}
          {outgoing && (read ? <CheckCheck className="h-3 w-3 text-[#53bdeb]" /> : <Check className="h-3 w-3" />)}
        </div>
      </div>
    </div>
  );
}

export default function PhoneMockup() {
  return (
    <div className="relative w-full max-w-[300px] mx-auto">
      <div className="absolute -inset-10 bg-coral/20 blur-3xl rounded-full" />

      <div className="relative rounded-[2.75rem] bg-[#111] p-2.5 shadow-[0_30px_60px_-15px_rgba(15,35,24,0.5)] rotate-2">
        <div className="rounded-[2.2rem] overflow-hidden bg-white">
          <div className="bg-[#075E54] px-3 pt-3 pb-0.5">
            <div className="flex items-center justify-between text-white text-[11px] font-semibold px-1 pb-2">
              <span>9:41</span>
              <span>●●●●●</span>
            </div>
            <div className="flex items-center gap-2 pb-3">
              <ArrowLeft className="h-4 w-4 text-white" />
              <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">
                PA
              </div>
              <div className="flex-1">
                <p className="text-white text-[13px] font-semibold leading-tight">Padaria da Ana</p>
                <p className="text-white/70 text-[10px] leading-tight">online</p>
              </div>
              <Video className="h-4 w-4 text-white/90" />
              <Phone className="h-4 w-4 text-white/90" />
              <MoreVertical className="h-4 w-4 text-white/90" />
            </div>
          </div>

          <div className="bg-[#ECE5DD] px-3 py-4 space-y-2 min-h-[340px]">
            <div className="flex justify-center mb-1">
              <span className="bg-[#e1f2fb] text-[#54656f] text-[10px] px-2.5 py-1 rounded-md">
                HOJE
              </span>
            </div>

            <Bubble
              outgoing
              read
              time="09:14"
              text="Oi, Ana! 👋 Faz 30 dias que você não vem aqui."
            />
            <Bubble outgoing read time="09:14" text="Separei 15% OFF pra você essa semana 🎁" />
            <Bubble outgoing read time="09:14" text={'Cupom: VOLTA15'} />
            <Bubble time="09:26" text="Ownn, que fofo! Vou aí sábado 💚" />
          </div>

          <div className="bg-[#ECE5DD] px-2.5 py-2 flex items-center gap-2">
            <div className="flex-1 bg-white rounded-full px-3.5 py-2 text-[12px] text-[#8696a0]">
              Mensagem
            </div>
            <Plus className="h-4 w-4 text-[#54656f]" />
            <div className="h-8 w-8 rounded-full bg-[#075E54] flex items-center justify-center">
              <Mic className="h-3.5 w-3.5 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-6 bottom-10 sm:-left-10 bg-white rounded-2xl shadow-[0_16px_40px_-10px_rgba(15,35,24,0.3)] px-4 py-3 rotate-[-4deg]">
        <p className="font-display text-2xl leading-none text-coral">42%</p>
        <p className="text-[11px] font-semibold text-ink/70 mt-1 leading-tight max-w-[110px]">
          dos clientes voltaram com esse cupom
        </p>
      </div>
    </div>
  );
}
