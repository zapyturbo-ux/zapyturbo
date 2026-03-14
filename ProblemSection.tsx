/* ============================================================
   ProblemSection — ZapyTurbo "Obsidian Intelligence"
   Pain points com ícones e cards glassmorphism
   ============================================================ */
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, TrendingDown, AlertTriangle, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Clientes não esperam",
    description: "Mensagens chegam a qualquer hora — de madrugada, fins de semana, feriados. Sem resposta imediata, o cliente vai embora.",
    color: "oklch(0.65 0.22 25)",
  },
  {
    icon: TrendingDown,
    title: "Leads perdidos todo dia",
    description: "Cada mensagem sem resposta é uma venda perdida. Enquanto você dorme, a concorrência está atendendo.",
    color: "oklch(0.65 0.22 25)",
  },
  {
    icon: AlertTriangle,
    title: "Atendimento lento e manual",
    description: "Responder manualmente cada cliente consome horas do seu dia e limita severamente o crescimento do negócio.",
    color: "oklch(0.65 0.22 25)",
  },
  {
    icon: Users,
    title: "Escala impossível",
    description: "Com atendimento humano, você não consegue atender 100 clientes ao mesmo tempo. A IA não tem esse limite.",
    color: "oklch(0.65 0.22 25)",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="problema" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background orbs */}
      <div className="orb-blue w-[400px] h-[400px] top-0 right-0 opacity-20" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-card border border-red-500/20 px-3 py-1.5 rounded-full text-xs font-semibold text-red-400 mb-4">
            <AlertTriangle className="w-3 h-3" />
            O problema real
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Você perde vendas{" "}
            <span className="relative">
              <span className="text-red-400">todos os dias</span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-400/40 rounded-full" />
            </span>{" "}
            no WhatsApp
          </h2>
          <p className="text-white/55 text-lg leading-relaxed">
            O WhatsApp é o canal de vendas mais poderoso do Brasil — mas sem automação, ele se torna um gargalo que impede seu crescimento.
          </p>
        </motion.div>

        {/* Problem cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group glass-card p-6 rounded-2xl hover:bg-white/5 transition-all duration-300 border border-red-500/10 hover:border-red-500/20"
            >
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mb-4 group-hover:bg-red-500/15 transition-colors">
                <problem.icon className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="font-bold text-white mb-2">{problem.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 glass-card border border-red-500/15 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4"
        >
          <div className="text-5xl font-extrabold text-red-400">73%</div>
          <p className="text-white/60 text-sm sm:text-base">
            dos consumidores brasileiros esperam resposta no WhatsApp em{" "}
            <span className="text-white font-semibold">menos de 1 hora</span>. Empresas que demoram perdem o cliente para a concorrência.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
