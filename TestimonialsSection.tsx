/* ============================================================
   TestimonialsSection — ZapyTurbo "Obsidian Intelligence"
   Social proof with testimonial cards and metrics
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Fernanda Oliveira",
    role: "Proprietária — Loja de Moda Online",
    avatar: "FO",
    rating: 5,
    text: "Antes eu perdia clientes toda noite. Com a ZapyTurbo, meu WhatsApp atende 24h e minhas vendas triplicaram em 2 meses. Melhor investimento que fiz para o meu negócio.",
    metric: "+312% em vendas",
    color: "from-pink-500/10 to-rose-500/5",
    border: "border-pink-500/15",
  },
  {
    name: "Ricardo Mendes",
    role: "CEO — Agência de Marketing Digital",
    avatar: "RM",
    rating: 5,
    text: "Gerencio 3 WhatsApps diferentes com o plano Turbo. A IA qualifica os leads automaticamente e minha equipe só fala com quem já está pronto para comprar. Incrível!",
    metric: "3x mais leads qualificados",
    color: "from-blue-500/10 to-cyan-500/5",
    border: "border-blue-500/15",
  },
  {
    name: "Camila Santos",
    role: "Consultora — Saúde e Bem-estar",
    avatar: "CS",
    rating: 5,
    text: "Minha agenda estava sempre cheia de mensagens sem resposta. Agora a IA agenda consultas, responde dúvidas e eu só entro quando o cliente já está confirmado. Liberdade total!",
    metric: "90% menos tempo no celular",
    color: "from-emerald-500/10 to-teal-500/5",
    border: "border-emerald-500/15",
  },
  {
    name: "Paulo Rodrigues",
    role: "Diretor Comercial — Imobiliária",
    avatar: "PR",
    rating: 5,
    text: "No mercado imobiliário, velocidade é tudo. A ZapyTurbo responde interessados em segundos, apresenta os imóveis e agenda visitas. Nossa taxa de conversão subiu 40%.",
    metric: "+40% taxa de conversão",
    color: "from-purple-500/10 to-violet-500/5",
    border: "border-purple-500/15",
  },
  {
    name: "Ana Lima",
    role: "Empreendedora — E-commerce de Cosméticos",
    avatar: "AL",
    rating: 5,
    text: "Pensava que precisaria de uma equipe enorme para crescer. Com a IA, atendo centenas de clientes por dia sozinha. O ROI foi imediato — paguei o plano no primeiro dia.",
    metric: "ROI no primeiro dia",
    color: "from-orange-500/10 to-amber-500/5",
    border: "border-orange-500/15",
  },
  {
    name: "Thiago Costa",
    role: "Fundador — SaaS B2B",
    avatar: "TC",
    rating: 5,
    text: "Integrei a ZapyTurbo com nosso CRM via API. Agora cada lead do WhatsApp entra automaticamente no funil de vendas. A automação é impressionante e o suporte é excelente.",
    metric: "Integração total com CRM",
    color: "from-cyan-500/10 to-sky-500/5",
    border: "border-cyan-500/15",
  },
];

const metrics = [
  { value: "+3.000", label: "Empresas ativas" },
  { value: "98%", label: "Satisfação dos clientes" },
  { value: "2.4M+", label: "Mensagens por mês" },
  { value: "4.9★", label: "Avaliação média" },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="depoimentos" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="section-divider mb-0" />
      <div className="orb-blue w-[400px] h-[400px] left-0 bottom-0 opacity-10" />
      <div className="orb-purple w-[400px] h-[400px] right-0 top-0 opacity-10" />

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
            <Star className="w-3 h-3 text-yellow-400" />
            Prova social
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Empresas que{" "}
            <span className="text-gradient">transformaram</span>{" "}
            suas vendas
          </h2>
          <p className="text-white/55 text-lg leading-relaxed">
            Mais de 3.000 negócios já automatizaram seu WhatsApp com ZapyTurbo.
          </p>
        </motion.div>

        {/* Metrics row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {metrics.map((metric, i) => (
            <div key={i} className="glass-card border-glow rounded-2xl p-5 text-center">
              <div className="text-3xl font-extrabold text-gradient mb-1">{metric.value}</div>
              <div className="text-xs text-white/45">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className={`relative glass-card border ${t.border} rounded-2xl p-6 flex flex-col gap-4 overflow-hidden group hover:scale-[1.01] transition-transform duration-300`}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Quote icon */}
                <Quote className="w-6 h-6 text-white/15 mb-2" />

                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-sm text-white/65 leading-relaxed mb-4">"{t.text}"</p>

                {/* Metric badge */}
                <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-4">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-400">{t.metric}</span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full btn-neon flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
