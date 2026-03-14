/* ============================================================
   BenefitsSection — ZapyTurbo "Obsidian Intelligence"
   Technology cards with glassmorphism and neon icons
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, UserCheck, Cpu, FolderOpen, BarChart3, Zap } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Atendimento 24h por dia",
    description: "Nunca mais perca um cliente por estar offline. A IA atende enquanto você dorme, viaja ou descansa.",
    gradient: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/15",
  },
  {
    icon: UserCheck,
    title: "Zero clientes perdidos",
    description: "Resposta instantânea para cada mensagem. Nenhum lead fica sem atendimento, independente do volume.",
    gradient: "from-emerald-500/20 to-teal-500/10",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/15",
  },
  {
    icon: Cpu,
    title: "Automação inteligente",
    description: "IA treinada para entender contexto, intenção e conduzir conversas de forma natural e persuasiva.",
    gradient: "from-purple-500/20 to-violet-500/10",
    border: "border-purple-500/20",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/15",
  },
  {
    icon: FolderOpen,
    title: "Organização automática",
    description: "Contatos classificados por interesse, estágio do funil e prioridade. CRM integrado sem esforço.",
    gradient: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/20",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/15",
  },
  {
    icon: BarChart3,
    title: "Mais vendas, menos esforço",
    description: "Empresas que usam ZapyTurbo reportam aumento médio de 3x nas conversões de WhatsApp.",
    gradient: "from-pink-500/20 to-rose-500/10",
    border: "border-pink-500/20",
    iconColor: "text-pink-400",
    iconBg: "bg-pink-500/15",
  },
  {
    icon: Zap,
    title: "Setup em 5 minutos",
    description: "Conecte seu WhatsApp, configure as respostas e a IA já começa a trabalhar. Sem código, sem complicação.",
    gradient: "from-yellow-500/20 to-amber-500/10",
    border: "border-yellow-500/20",
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-500/15",
  },
];

export default function BenefitsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="beneficios" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="orb-blue w-[600px] h-[600px] left-1/2 -translate-x-1/2 top-0 opacity-10" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-card border-glow px-3 py-1.5 rounded-full text-xs font-semibold text-gradient mb-4">
            <Zap className="w-3 h-3" />
            Por que escolher ZapyTurbo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Tudo que seu negócio{" "}
            <span className="text-gradient">precisa</span>
          </h2>
          <p className="text-white/55 text-lg leading-relaxed">
            Uma plataforma completa para transformar seu WhatsApp em uma máquina de vendas automatizada.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative glass-card p-6 rounded-2xl border ${benefit.border} hover:scale-[1.02] transition-all duration-300 overflow-hidden`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-2xl ${benefit.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className={`w-6 h-6 ${benefit.iconColor}`} />
                </div>
                <h3 className="font-bold text-white text-base mb-2">{benefit.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
