/* ============================================================
   SolutionSection — ZapyTurbo "Obsidian Intelligence"
   Asymmetric layout: image left, features right
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, Brain, Package, LayoutGrid, TrendingUp, CheckCircle2 } from "lucide-react";

const AI_BRAIN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427181276/9Bwswbt8BB8vtPDSnkikwK/ai-brain-abstract-3EpJgesHVfqJkDsZDDyDS4.webp";

const features = [
  {
    icon: MessageSquare,
    title: "Responde mensagens automaticamente",
    description: "A IA responde instantaneamente, 24 horas por dia, 7 dias por semana.",
  },
  {
    icon: Brain,
    title: "Entende perguntas do cliente",
    description: "Processamento de linguagem natural para compreender intenções e contexto.",
  },
  {
    icon: Package,
    title: "Apresenta produtos e serviços",
    description: "Catálogo inteligente que apresenta o que o cliente precisa no momento certo.",
  },
  {
    icon: LayoutGrid,
    title: "Organiza conversas automaticamente",
    description: "Classifica e prioriza leads para que sua equipe foque no que importa.",
  },
  {
    icon: TrendingUp,
    title: "Converte vendas com IA",
    description: "Conduz o cliente pelo funil de vendas e fecha negócios automaticamente.",
  },
];

export default function SolutionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="solucao" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Orbs */}
      <div className="orb-purple w-[500px] h-[500px] -left-40 top-0 opacity-25" />
      <div className="orb-blue w-[400px] h-[400px] right-0 bottom-0 opacity-20" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[oklch(0.52_0.28_290/0.2)] to-[oklch(0.62_0.22_240/0.15)] blur-3xl" />
            <div className="relative animate-float">
              <img
                src={AI_BRAIN}
                alt="Inteligência Artificial ZapyTurbo"
                className="w-full max-w-md mx-auto rounded-3xl"
                style={{ boxShadow: "0 0 80px oklch(0.52 0.28 290 / 0.3)" }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-4 -right-4 glass-card border-glow p-4 rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl btn-neon flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-white/50">Modelo de IA</div>
                  <div className="text-sm font-bold text-white">GPT-4 Turbo</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text + Features */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 glass-card border border-[oklch(0.62_0.22_240/0.3)] px-3 py-1.5 rounded-full text-xs font-semibold text-gradient mb-4">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                A solução completa
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                A{" "}
                <span className="text-gradient">ZapyTurbo</span>{" "}
                resolve isso automaticamente
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-8">
                Nossa inteligência artificial assume o atendimento do seu WhatsApp e transforma cada conversa em uma oportunidade de venda.
              </p>
            </motion.div>

            <div className="flex flex-col gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-9 h-9 rounded-xl glass-card border-glow flex items-center justify-center flex-shrink-0 group-hover:btn-neon transition-all duration-300">
                    <feature.icon className="w-4 h-4 text-[oklch(0.68_0.22_230)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-0.5">{feature.title}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
