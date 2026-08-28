import { Check, CheckCheck } from 'lucide-react';

export default function ChatMockup() {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="absolute -inset-8 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="relative rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 bg-slate-800/80 border-b border-white/5">
          <div className="h-9 w-9 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm">
            LM
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Loja da Maria</p>
            <p className="text-xs text-emerald-400">via Rebuy · WhatsApp</p>
          </div>
        </div>

        <div className="p-4 space-y-3 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_60%)]">
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600/90 text-white text-sm px-3.5 py-2.5 shadow">
              Oi, Camila! Faz 30 dias que você não passa aqui 👀 separei um
              cupom de 15% pra você voltar essa semana.
              <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-emerald-100/80">
                09:14 <CheckCheck className="h-3 w-3" />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="max-w-[70%] rounded-2xl rounded-tr-sm bg-emerald-600/90 text-white text-sm px-3.5 py-2.5 shadow">
              Cupom: <span className="font-semibold">VOLTA15</span>
              <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-emerald-100/80">
                09:14 <Check className="h-3 w-3" />
              </div>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-slate-700/80 text-white text-sm px-3.5 py-2.5 shadow">
              Ownn, obrigada! Passo aí sábado 💜
              <div className="mt-1 text-[10px] text-slate-400">09:22</div>
            </div>
          </div>
        </div>

        <div className="px-4 py-3 border-t border-white/5 bg-slate-800/50">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Campanha &ldquo;Reative 30 dias&rdquo;</span>
            <span className="text-emerald-400 font-medium">42% voltaram</span>
          </div>
        </div>
      </div>
    </div>
  );
}
