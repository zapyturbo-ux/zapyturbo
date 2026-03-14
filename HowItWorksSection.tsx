/* ============================================================
   HowItWorksSection — ZapyTurbo "Obsidian Intelligence"
   3-step process with animated connectors and neon numbers
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Settings2, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Smartphone,
    title: "Conecte seu WhatsApp",
    description: "Escaneie o QR Code e conecte seu número em segundos. Funciona com qualquer número de WhatsApp Business ou pessoal.",
    detail: "Sem instalar nada no celular",
  },
  {
    number: "02",
    icon: Settings2,
    title: "Configure suas respostas",
    description: "Defina o tom da sua marca, adicione informações sobre seus produtos e personalize como a IA deve se comunicar.",
    detail: "Interface simples, sem código",
  },
  {
    number: "03",
    icon: Rocket,
    title: "A IA começa a atender",
    description: "Pronto! Sua IA já está ativa, respondendo clientes, apresentando produtos e fechando vendas automaticamente.",
    detail: "Ativo em menos de 5 minutos",
  },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="como-funciona" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Divider top */}
      <div className="section-divider mb-0" />

      <div className="orb-purple w-[400px] h-[400px] right-0 top-0 opacity-15" />

      <div className="container relative z-10 pt-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 glass-card border-glow px-3 py-1.5 rounded-full text-xs font-semibold text-gradient mb-4">
            <Rocket className="w-3 h-3" />
            Simples de configurar
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Como funciona em{" "}
            <span className="text-gradient">3 passos</span>
          </h2>
          <p className="text-white/55 text-lg leading-relaxed">
            Você não precisa ser técnico. Em menos de 5 minutos sua IA já está atendendo clientes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px">
            <div className="h-full bg-gradient-to-r from-[oklch(0.62_0.22_240/0.4)] via-[oklch(0.52_0.28_290/0.4)] to-[oklch(0.62_0.22_240/0.4)]" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number + icon */}
                <div className="relative mb-6">
                  {/* Outer ring */}
                  <div className="w-32 h-32 rounded-full border border-[oklch(0.62_0.22_240/0.2)] flex items-center justify-center">
                    {/* Inner circle */}
                    <div className="w-24 h-24 rounded-full glass-card border-glow flex items-center justify-center relative">
                      <step.icon className="w-8 h-8 text-[oklch(0.68_0.22_230)]" />
                      {/* Number badge */}
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full btn-neon flex items-center justify-center">
                        <span className="text-[10px] font-bold text-white font-mono">{step.number}</span>
                      </div>
                    </div>
                  </div>
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-full bg-[oklch(0.62_0.22_240/0.08)] blur-xl" />
                </div>

                {/* Arrow between steps (mobile) */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mb-6">
                    <ArrowRight className="w-5 h-5 text-white/20 rotate-90" />
                  </div>
                )}

                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-3">{step.description}</p>
                <div className="inline-flex items-center gap-1.5 text-xs text-[oklch(0.68_0.22_230)] font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.68_0.22_230)]" />
                  {step.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <button
            onClick={() => document.querySelector("#planos")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-neon inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white"
          >
            Começar agora — é grátis por 7 dias
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
