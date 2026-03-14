/* ============================================================
   CTASection — ZapyTurbo "Obsidian Intelligence"
   Final call-to-action with dramatic orb background
   ============================================================ */
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Zap, Shield, Clock } from "lucide-react";

const CTA_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427181276/9Bwswbt8BB8vtPDSnkikwK/cta-bg-gfpatsuoYycvLwH5uiqc4X.webp";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 lg:py-36 overflow-hidden">
      <div className="section-divider mb-0" />

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${CTA_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.09_0.025_265)] via-transparent to-[oklch(0.09_0.025_265)]" />

      {/* Orbs */}
      <div className="orb-blue w-[600px] h-[600px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-30" />
      <div className="orb-purple w-[400px] h-[400px] left-1/4 top-1/2 -translate-y-1/2 opacity-20" />

      <div className="container relative z-10 pt-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-card border-glow px-3 py-1.5 rounded-full text-xs font-semibold text-gradient mb-6">
            <Zap className="w-3 h-3" />
            Comece hoje mesmo
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6">
            Deixe a{" "}
            <span className="text-gradient">ZapyTurbo</span>{" "}
            trabalhar enquanto você{" "}
            <span className="text-white/90">vive sua vida</span>
          </h2>

          <p className="text-lg text-white/55 leading-relaxed mb-10 max-w-xl mx-auto">
            Sua IA está pronta para atender, vender e crescer seu negócio — 24 horas por dia, 7 dias por semana, sem você precisar estar presente.
          </p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <button
              onClick={() => document.querySelector("#planos")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-neon flex items-center gap-2 px-10 py-4 rounded-xl text-lg font-bold text-white"
              style={{ boxShadow: "0 0 40px oklch(0.62 0.22 240 / 0.4), 0 20px 60px oklch(0.62 0.22 240 / 0.2)" }}
            >
              Começar agora — 7 dias grátis
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/40"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Sem cartão de crédito</span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Setup em 5 minutos</span>
            </div>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>Cancele quando quiser</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
