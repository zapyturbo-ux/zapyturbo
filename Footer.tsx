/* ============================================================
   Footer — ZapyTurbo "Obsidian Intelligence"
   Clean dark footer with logo, links and social
   ============================================================ */
import { Zap, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const footerLinks = {
  Produto: ["Funcionalidades", "Planos", "API", "Integrações", "Changelog"],
  Empresa: ["Sobre nós", "Blog", "Carreiras", "Parceiros", "Contato"],
  Suporte: ["Central de ajuda", "Documentação", "Status do sistema", "Comunidade"],
  Legal: ["Termos de uso", "Privacidade", "Cookies", "LGPD"],
};

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter/X" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg btn-neon flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="white" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-gradient">Zapy</span>
                <span className="text-white">Turbo</span>
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-5 max-w-xs">
              Plataforma de inteligência artificial para automação de atendimento e vendas no WhatsApp.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <button
                  key={social.label}
                  aria-label={social.label}
                  className="w-8 h-8 rounded-lg glass-card border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-200"
                >
                  <social.icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-4">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/35 hover:text-white/70 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <span>© 2025 ZapyTurbo. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1">
            Feito com <span className="text-red-400">♥</span> no Brasil
          </span>
        </div>
      </div>
    </footer>
  );
}
