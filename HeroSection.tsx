/* ============================================================
   HeroSection — ZapyTurbo "Obsidian Intelligence"
   Asymmetric layout: text left, hero image right
   Orbs, particles, grid perspective, animated badge
   ============================================================ */
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Shield, Zap } from "lucide-react";
import { useEffect, useRef } from "react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427181276/9Bwswbt8BB8vtPDSnkikwK/hero-ai-whatsapp-euiPtEkh36A6bSdLELTb35.webp";

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["oklch(0.68 0.22 230)", "oklch(0.58 0.28 290)", "oklch(0.78 0.18 200)"];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 179, 237, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}

const stats = [
  { value: "24/7", label: "Atendimento ativo" },
  { value: "+3.000", label: "Empresas usando" },
  { value: "98%", label: "Taxa de resposta" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 grid-perspective opacity-40" />
      <ParticleCanvas />

      {/* Orbs */}
      <div className="orb-blue w-[600px] h-[600px] -top-40 -left-40 opacity-60" />
      <div className="orb-purple w-[500px] h-[500px] top-20 right-0 opacity-40" />
      <div className="orb-blue w-[400px] h-[400px] bottom-0 left-1/3 opacity-30" />

      <div className="container relative z-10 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 self-start"
            >
              <div className="flex items-center gap-2 glass-card border-glow px-3 py-1.5 rounded-full text-xs font-semibold">
                <Sparkles className="w-3 h-3 text-[oklch(0.68_0.22_230)]" />
                <span className="text-gradient">Powered by Artificial Intelligence</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight"
            >
              Automatize seu{" "}
              <span className="text-gradient">WhatsApp</span>{" "}
              com{" "}
              <span className="relative inline-block">
                <span className="text-gradient">Inteligência</span>
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[oklch(0.62_0.22_240)] to-[oklch(0.52_0.28_290)] rounded-full" />
              </span>{" "}
              Artificial
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/60 leading-relaxed max-w-lg"
            >
              Um atendente virtual que responde seus clientes, apresenta seus serviços e ajuda a fechar vendas{" "}
              <span className="text-white/90 font-semibold">automaticamente</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={() => document.querySelector("#planos")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-neon flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold text-white"
              >
                Começar agora
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.querySelector("#demonstracao")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-white/80 glass-card hover:bg-white/8 transition-all duration-200 border border-white/10"
              >
                <Play className="w-4 h-4 fill-current" />
                Ver demonstração
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-6 pt-2"
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-extrabold text-gradient">{stat.value}</span>
                  <span className="text-xs text-white/50">{stat.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4 pt-1"
            >
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Dados protegidos</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Zap className="w-3.5 h-3.5 text-yellow-400" />
                <span>Setup em 5 minutos</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[oklch(0.62_0.22_240/0.2)] to-[oklch(0.52_0.28_290/0.15)] blur-3xl" />

            <div className="relative animate-float">
              <img
                src={HERO_IMAGE}
                alt="ZapyTurbo — Interface de IA para WhatsApp"
                className="w-full max-w-xl rounded-2xl shadow-2xl"
                style={{ boxShadow: "0 0 60px oklch(0.62 0.22 240 / 0.25), 0 40px 80px oklch(0 0 0 / 0.5)" }}
              />
              {/* Overlay shimmer */}
              <div className="absolute inset-0 rounded-2xl shimmer pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[oklch(0.09_0.025_265)] to-transparent pointer-events-none" />
    </section>
  );
}
