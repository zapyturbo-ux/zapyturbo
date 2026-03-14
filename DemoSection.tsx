/* ============================================================
   DemoSection — ZapyTurbo "Obsidian Intelligence"
   Animated WhatsApp chat simulation with AI responses
   ============================================================ */
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Phone, Video, MoreVertical, ArrowLeft, Wifi, Battery, Signal, Check, CheckCheck, Bot } from "lucide-react";

const CHAT_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427181276/9Bwswbt8BB8vtPDSnkikwK/chat-demo-bg-CVc6Dt69ECwJ9V3eynAMuG.webp";

type Message = {
  id: number;
  type: "user" | "ai";
  text: string;
  time: string;
  delay: number;
};

const messages: Message[] = [
  { id: 1, type: "user", text: "Olá, gostaria de saber mais sobre o serviço.", time: "14:32", delay: 0 },
  { id: 2, type: "ai", text: "Olá! 👋 Seja bem-vindo! Sou a assistente virtual da ZapyTurbo. Vou te explicar tudo sobre nossos planos.", time: "14:32", delay: 1200 },
  { id: 3, type: "ai", text: "Temos 3 opções:\n\n⚡ *Starter* — 1 WhatsApp\n🚀 *Turbo* — até 3 WhatsApps\n💎 *Pro* — ilimitado\n\nQual se encaixa melhor no seu negócio?", time: "14:33", delay: 2400 },
  { id: 4, type: "user", text: "Me fala mais sobre o plano Turbo.", time: "14:33", delay: 3800 },
  { id: 5, type: "ai", text: "Ótima escolha! 🚀 O plano *Turbo* permite conectar até 3 números de WhatsApp com IA respondendo automaticamente 24h por dia.", time: "14:34", delay: 5000 },
  { id: 6, type: "ai", text: "Quer que eu te envie o link para começar agora? É só clicar em *Começar agora* no site! 😊", time: "14:34", delay: 6200 },
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div className="w-7 h-7 rounded-full btn-neon flex items-center justify-center flex-shrink-0">
        <Bot className="w-3.5 h-3.5 text-white" />
      </div>
      <div className="chat-bubble-ai px-4 py-3">
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="typing-dot w-1.5 h-1.5 rounded-full bg-white/50"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ message, visible }: { message: Message; visible: boolean }) {
  const isUser = message.type === "user";
  const formattedText = message.text
    .split("\n")
    .map((line, i) => {
      const parts = line.split(/\*([^*]+)\*/g);
      return (
        <span key={i}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
          )}
          {i < message.text.split("\n").length - 1 && <br />}
        </span>
      );
    });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`flex items-end gap-2 mb-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
        >
          {!isUser && (
            <div className="w-7 h-7 rounded-full btn-neon flex items-center justify-center flex-shrink-0">
              <Bot className="w-3.5 h-3.5 text-white" />
            </div>
          )}
          <div className={`max-w-[75%] ${isUser ? "chat-bubble-user" : "chat-bubble-ai"} px-4 py-2.5`}>
            <p className="text-sm text-white/90 leading-relaxed">{formattedText}</p>
            <div className={`flex items-center gap-1 mt-1 ${isUser ? "justify-end" : "justify-start"}`}>
              <span className="text-[10px] text-white/30">{message.time}</span>
              {isUser && <CheckCheck className="w-3 h-3 text-[oklch(0.68_0.22_230)]" />}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function DemoSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [showTyping, setShowTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inView) return;

    let timeouts: ReturnType<typeof setTimeout>[] = [];

    messages.forEach((msg, i) => {
      // Show typing indicator before AI messages
      if (msg.type === "ai" && i > 0) {
        const typingTimeout = setTimeout(() => {
          setShowTyping(true);
        }, msg.delay - 800);
        timeouts.push(typingTimeout);
      }

      const showTimeout = setTimeout(() => {
        setShowTyping(false);
        setVisibleMessages((prev) => [...prev, msg.id]);
        // Auto-scroll
        setTimeout(() => {
          chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
        }, 100);
      }, msg.delay);
      timeouts.push(showTimeout);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [inView]);

  return (
    <section id="demonstracao" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="orb-blue w-[500px] h-[500px] left-0 top-0 opacity-15" />
      <div className="orb-purple w-[400px] h-[400px] right-0 bottom-0 opacity-15" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 glass-card border border-[oklch(0.62_0.22_240/0.3)] px-3 py-1.5 rounded-full text-xs font-semibold text-gradient mb-4">
              <Bot className="w-3 h-3" />
              Demonstração ao vivo
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
              Veja a IA em{" "}
              <span className="text-gradient">ação</span>{" "}
              no WhatsApp
            </h2>
            <p className="text-white/55 text-lg leading-relaxed mb-6">
              A ZapyTurbo conduz a conversa de forma natural, entende o que o cliente precisa e guia até o fechamento da venda — tudo automaticamente.
            </p>

            <div className="flex flex-col gap-3">
              {[
                "Responde em menos de 1 segundo",
                "Entende linguagem natural e gírias",
                "Apresenta produtos com imagens e links",
                "Qualifica leads automaticamente",
                "Transfere para humano quando necessário",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <span className="text-sm text-white/70">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Phone mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            {/* Phone frame */}
            <div
              className="relative w-72 rounded-[2.5rem] overflow-hidden"
              style={{
                background: "oklch(0.08 0.02 265)",
                boxShadow: "0 0 0 2px oklch(1 0 0 / 8%), 0 0 60px oklch(0.62 0.22 240 / 0.2), 0 40px 80px oklch(0 0 0 / 0.6)",
              }}
            >
              {/* Status bar */}
              <div className="flex items-center justify-between px-5 pt-3 pb-1 bg-[oklch(0.12_0.025_265)]">
                <span className="text-[10px] text-white/60 font-mono">14:32</span>
                <div className="flex items-center gap-1">
                  <Signal className="w-3 h-3 text-white/60" />
                  <Wifi className="w-3 h-3 text-white/60" />
                  <Battery className="w-3.5 h-3.5 text-white/60" />
                </div>
              </div>

              {/* WhatsApp header */}
              <div className="flex items-center gap-3 px-4 py-3 bg-[oklch(0.14_0.03_265)] border-b border-white/5">
                <ArrowLeft className="w-4 h-4 text-white/60" />
                <div className="w-8 h-8 rounded-full btn-neon flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-white">ZapyTurbo IA</div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                    <span className="text-[10px] text-emerald-400">online agora</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Video className="w-4 h-4 text-white/50" />
                  <Phone className="w-4 h-4 text-white/50" />
                  <MoreVertical className="w-4 h-4 text-white/50" />
                </div>
              </div>

              {/* Chat area */}
              <div
                ref={chatRef}
                className="relative h-96 overflow-y-auto px-3 py-4 overflow-x-hidden"
                style={{
                  backgroundImage: `url(${CHAT_BG})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-[oklch(0.08_0.02_265/0.7)]" />
                <div className="relative z-10">
                  {messages.map((msg) => (
                    <ChatMessage
                      key={msg.id}
                      message={msg}
                      visible={visibleMessages.includes(msg.id)}
                    />
                  ))}
                  {showTyping && <TypingIndicator />}
                </div>
              </div>

              {/* Input bar */}
              <div className="flex items-center gap-2 px-3 py-3 bg-[oklch(0.12_0.025_265)] border-t border-white/5">
                <div className="flex-1 bg-white/5 rounded-full px-4 py-2 text-xs text-white/30">
                  Digite uma mensagem...
                </div>
                <div className="w-8 h-8 rounded-full btn-neon flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
