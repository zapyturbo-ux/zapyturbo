/* ============================================================
   LeadForm — Formulário de captura de leads para ZapyTurbo
   Integrado com tRPC para persistência no banco de dados
   ============================================================ */
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Building2, MessageSquare, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function LeadForm() {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    whatsapp?: string;
    company?: string;
    plan?: "starter" | "turbo" | "pro";
    message?: string;
  }>({
    name: "",
    email: "",
    whatsapp: "",
    company: "",
    plan: undefined,
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const createLeadMutation = trpc.leads.create.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setFormData({ name: "", email: "", whatsapp: "", company: "", plan: undefined, message: "" });
      toast.success("Lead criado com sucesso! Entraremos em contato em breve.");
      setTimeout(() => setSubmitted(false), 5000);
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao criar lead");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "plan") {
      setFormData((prev) => ({ ...prev, [name]: (value || undefined) as "starter" | "turbo" | "pro" | undefined }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      toast.error("Nome e email são obrigatórios");
      return;
    }

    setIsSubmitting(true);
    await createLeadMutation.mutateAsync({
      name: formData.name,
      email: formData.email,
      whatsapp: formData.whatsapp,
      company: formData.company,
      plan: formData.plan,
      message: formData.message,
    });
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Lead criado com sucesso!</h3>
        <p className="text-white/50">Entraremos em contato em breve para discutir o melhor plano para você.</p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Nome */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Nome completo *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Seu nome"
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[oklch(0.62_0.22_240)] focus:outline-none transition-colors"
          required
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Email *</label>
        <div className="relative">
          <Mail className="absolute left-3 top-3.5 w-4 h-4 text-white/30 pointer-events-none" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="seu@email.com"
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[oklch(0.62_0.22_240)] focus:outline-none transition-colors"
            required
          />
        </div>
      </div>

      {/* WhatsApp */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">WhatsApp</label>
        <div className="relative">
          <Phone className="absolute left-3 top-3.5 w-4 h-4 text-white/30 pointer-events-none" />
          <input
            type="tel"
            name="whatsapp"
            value={formData.whatsapp}
            onChange={handleChange}
            placeholder="(11) 99999-9999"
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[oklch(0.62_0.22_240)] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Empresa */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Empresa</label>
        <div className="relative">
          <Building2 className="absolute left-3 top-3.5 w-4 h-4 text-white/30 pointer-events-none" />
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Sua empresa"
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[oklch(0.62_0.22_240)] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Plano */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Qual plano te interessa?</label>
        <select
          name="plan"
          value={formData.plan}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-[oklch(0.62_0.22_240)] focus:outline-none transition-colors"
        >
          <option value="">Selecione um plano</option>
          <option value="starter">Starter - R$ 97/mês</option>
          <option value="turbo">Turbo - R$ 197/mês</option>
          <option value="pro">Pro - R$ 397/mês</option>
        </select>
      </div>

      {/* Mensagem */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Mensagem (opcional)</label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-white/30 pointer-events-none" />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Conte-nos mais sobre seu negócio..."
            rows={3}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[oklch(0.62_0.22_240)] focus:outline-none transition-colors resize-none"
          />
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
        className="w-full btn-neon py-3 rounded-lg text-base font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            Começar agora — 7 dias grátis
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </motion.button>

      {/* Privacy note */}
      <p className="text-xs text-white/35 text-center">
        Seus dados são protegidos e nunca serão compartilhados com terceiros.
      </p>
    </motion.form>
  );
}
