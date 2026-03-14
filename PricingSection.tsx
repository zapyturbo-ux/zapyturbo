/* ============================================================
   PricingSection — ZapyTurbo "Obsidian Intelligence"
   3 pricing tiers, Turbo highlighted with neon glow
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Zap, Star, Crown, ArrowRight } from "lucide-react";

const plans = [
  {
    id: "starter",
    icon: Zap,
    name: "Starter",
    price: "R$ 97",
    period: "/mês",
    tagline: "Para começar a automatizar",
    highlight: false,
    badge: null,
    features: [
      "1 número de WhatsApp",
      "IA respondendo 24/7",
      "Até 1.000 mensagens/mês",
      "Respostas automáticas básicas",
      "Relatórios simples",
      "Suporte por e-mail",
    ],
    cta: "Começar com Starter",
    color: "border-white/10",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/15",
  },
  {
    id: "turbo",
    icon: Star,
    name: "Turbo",
    price: "R$ 197",
    period: "/mês",
    tagline: "O mais escolhido pelas empresas",
    highlight: true,
    badge: "Mais popular",
    features: [
      "Até 3 números de WhatsApp",
      "IA avançada com GPT-4",
      "Mensagens ilimitadas",
      "Funil de vendas automático",
      "Qualificação de leads",
      "Relatórios avançados",
      "Integração com CRM",
      "Suporte prioritário",
    ],
    cta: "Começar com Turbo",
    color: "border-[oklch(0.62_0.22_240/0.5)]",
    iconColor: "text-white",
    iconBg: "btn-neon",
  },
  {
    id: "pro",
    icon: Crown,
    name: "Pro",
    price: "R$ 397",
    period: "/mês",
    tagline: "Para operações em escala",
    highlight: false,
    badge: null,
    features: [
      "WhatsApps ilimitados",
      "IA com modelo personalizado",
      "Mensagens ilimitadas",
      "Multi-atendentes humanos",
      "API completa",
      "Webhooks e integrações",
      "Dashboard de equipe",
      "Gerente de conta dedicado",
    ],
    cta: "Começar com Pro",
    color: "border-purple-500/20",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/15",
  },
];

export default function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="planos" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="section-divider mb-0" />
      <div className="orb-blue w-[500px] h-[500px] left-0 top-0 opacity-10" />
      <div className="orb-purple w-[500px] h-[500px] right-0 bottom-0 opacity-10" />

      <div className="container relative z-10 pt-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-card border-glow px-3 py-1.5 rounded-full text-xs font-semibold text-gradient mb-4">
            <Star className="w-3 h-3" />
            Planos e preços
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Escolha o plano{" "}
            <span className="text-gradient">ideal</span>{" "}
            para seu negócio
          </h2>
          <p className="text-white/55 text-lg leading-relaxed">
            7 dias grátis em qualquer plano. Sem cartão de crédito. Cancele quando quiser.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`relative rounded-2xl border ${plan.color} ${
                plan.highlight
                  ? "glass-card lg:scale-105 lg:-mt-4"
                  : "glass-card"
              } p-6 flex flex-col gap-5 overflow-hidden`}
              style={
                plan.highlight
                  ? { boxShadow: "0 0 40px oklch(0.62 0.22 240 / 0.2), 0 0 80px oklch(0.62 0.22 240 / 0.08)" }
                  : {}
              }
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="btn-neon px-4 py-1 rounded-full text-xs font-bold text-white whitespace-nowrap">
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Shimmer for highlighted plan */}
              {plan.highlight && (
                <div className="absolute inset-0 shimmer pointer-events-none opacity-50" />
              )}

              <div className="relative z-10">
                {/* Icon + Name */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl ${plan.iconBg} flex items-center justify-center`}>
                    <plan.icon className={`w-5 h-5 ${plan.iconColor}`} />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">{plan.name}</div>
                    <div className="text-xs text-white/40">{plan.tagline}</div>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-5">
                  <span className={`text-4xl font-extrabold ${plan.highlight ? "text-gradient" : "text-white"}`}>
                    {plan.price}
                  </span>
                  <span className="text-white/40 text-sm">{plan.period}</span>
                </div>

                {/* Features */}
                <div className="flex flex-col gap-2.5 mb-6">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlight ? "bg-[oklch(0.62_0.22_240/0.2)]" : "bg-white/5"}`}>
                        <Check className={`w-2.5 h-2.5 ${plan.highlight ? "text-[oklch(0.68_0.22_230)]" : "text-white/50"}`} />
                      </div>
                      <span className="text-sm text-white/65">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 ${
                    plan.highlight
                      ? "btn-neon text-white"
                      : "glass-card border border-white/10 text-white/80 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-white/35 text-sm mt-10"
        >
          Todos os planos incluem 7 dias grátis • Sem cartão de crédito • Suporte em português
        </motion.p>
      </div>
    </section>
  );
}
