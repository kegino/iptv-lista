import { CHECKOUT_URL } from "@/lib/whatsapp";
import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaKeyword: string;
}

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Lista Mensal",
    duration: "30 dias de lista ativa",
    price: "R$ 35",
    period: "/mês",
    description: "Ideal para testar a organização das categorias e a fluidez dos canais esportivos.",
    popular: false,
    ctaKeyword: "Plano Mensal IPTV Lista",
    features: [
      "+35.000 canais em 4K e Full HD",
      "2 telas simultâneas inclusas",
      "Lista M3U e Xtream Codes inclusos",
      "Filmes e séries sob demanda atualizados",
      "Guia de programação EPG sincronizado",
      "Suporte humanizado no WhatsApp",
    ],
  },
  {
    id: "trimestral",
    name: "Lista Trimestral",
    duration: "90 dias de lista ativa",
    price: "R$ 100",
    period: "/trimestre",
    description: "3 meses de sinal estável com economia garantida e atualização semanal de novos filmes.",
    popular: false,
    ctaKeyword: "Plano Trimestral IPTV Lista",
    features: [
      "+35.000 canais em 4K e Full HD",
      "Lista M3U e Xtream Codes inclusos",
      "Filmes e séries sob demanda atualizados",
      "Economia direta sobre a mensalidade",
      "Suporte prioritário todos os dias",
    ],
  },
  {
    id: "semestral",
    name: "Lista Semestral",
    duration: "180 dias de lista ativa",
    price: "R$ 170",
    period: "/semestre",
    description: "O mais vendido! 6 meses de entretenimento completo com desconto especial de longa duração.",
    popular: true,
    ctaKeyword: "Plano Semestral IPTV Lista",
    features: [
      "+35.000 canais em 4K e Full HD",
      "Lista M3U e Xtream Codes inclusos",
      "Filmes e séries sob demanda atualizados",
      "Servidores CDN de máxima velocidade",
      "Suporte VIP dedicado no WhatsApp",
    ],
  },
  {
    id: "anual",
    name: "Lista Anual",
    duration: "365 dias de lista ativa",
    price: "R$ 300",
    period: "/ano",
    description: "Maior economia! 1 ano inteiro de lista com tudo liberado por apenas R$ 25,00 por mês.",
    popular: false,
    ctaKeyword: "Plano Anual IPTV Lista",
    features: [
      "+35.000 canais em 4K e Full HD",
      "Lista M3U e Xtream Codes inclusos",
      "Filmes e séries sob demanda atualizados",
      "Acesso VIP a todas as estreias do cinema",
      "Suporte prioritário 365 dias do ano",
    ],
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={`relative glass-card rounded-2xl p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
        plan.popular ? "border-blue-500/60 shadow-blue-950/40 ring-1 ring-blue-500/50" : ""
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-amber-500 px-3.5 py-1 text-xs font-bold text-slate-950 shadow-md">
          <Sparkles className="size-3.5" aria-hidden="true" />
          LISTA MAIS ESCOLHIDA
        </div>
      )}

      <div>
        <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
        <p className="mt-1 text-xs text-slate-300">{plan.duration}</p>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="font-display text-3xl sm:text-4xl font-extrabold text-white">{plan.price}</span>
          <span className="text-xs text-slate-300">{plan.period}</span>
        </div>
        <p className="mt-3 text-xs text-slate-300 leading-relaxed">{plan.description}</p>
      </div>

      <ul className="mt-6 space-y-2.5 text-xs text-slate-200 flex-1 border-t border-white/10 pt-5">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2">
            <Check className="size-4 shrink-0 text-blue-400 mt-0.5" aria-hidden="true" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-2">
        <WhatsAppButton href={CHECKOUT_URL}
          keyword={plan.ctaKeyword}
          href={CHECKOUT_URL}
          label="Adquirir Lista"
          variant={plan.popular ? "primary" : "whatsapp"}
          size="md"
          className="w-full"
        />
      </div>
    </div>
  );
}
