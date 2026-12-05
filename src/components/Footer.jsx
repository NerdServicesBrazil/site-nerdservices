import Icon from './Icon.jsx';
import { NAV, WHATS_NUM, WHATS_CEL, AGENDAR, INSTAGRAM_USER, PHONE_FIXO, PHONE_CEL, EMAIL, INSTAGRAM_URL, SISTEMA_URL, APP_ANDROID_URL, APP_IOS_URL } from '../data/site.js'; // FATIA 20261110_ANDROID

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
          className="card tilt group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 md:p-8 mb-14 hover:border-brand/60">
          <span className="ig-badge" aria-hidden="true"><Icon name="instagram" className="w-7 h-7" /></span>
          <span className="flex-1">
            <span className="block text-xl md:text-2xl font-semibold">Acompanhe a Nerd Services no Instagram</span>
            <span className="block text-tx2 mt-1">Novidades do OmniNerd, dicas de atendimento e bastidores — {INSTAGRAM_USER}</span>
          </span>
          <span className="btn btn-p shrink-0">Seguir {INSTAGRAM_USER}</span>
        </a>
        <div className="grid gap-10 md:grid-cols-4 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-1 mb-5">
              <img src="/logo-nerd.png" alt="Nerd Services" width="130" height="40" className="h-10 w-auto object-contain brightness-0 invert opacity-90" loading="lazy" />
              <span className="text-[10px] text-tx3 font-bold self-start -ml-0.5">®</span>
            </div>
            <p className="text-tx2 leading-relaxed max-w-xs">Software house de Maceió/AL, criadora do OmniNerd®.</p>
            <img src="/brand/omninerd-logo-dark.svg" alt="OmniNerd" width="120" height="30" className="h-7 w-auto mt-5" loading="lazy" />
          </div>
          <nav aria-label="Seções" className="space-y-3 text-tx2">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-tx3 mb-4">Site</h2>
            {NAV.map(([href, label]) => <a key={href} href={href} className="block hover:text-brand-l transition-colors">{label}</a>)}
          </nav>
          <div className="space-y-3 text-tx2">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-tx3 mb-4">Contato</h2>
            <a href={`tel:+${WHATS_NUM}`} className="flex items-center gap-3 hover:text-brand-l transition-colors"><Icon name="phone" className="w-5 h-5 text-brand-l" /> {PHONE_FIXO}</a>
            <a href={`https://wa.me/${WHATS_CEL}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-l transition-colors"><Icon name="message-circle" className="w-5 h-5 text-brand-l" /> {PHONE_CEL}</a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:text-brand-l transition-colors break-all"><Icon name="mail" className="w-5 h-5 text-brand-l shrink-0" /> {EMAIL}</a>
            <p className="flex items-center gap-3"><Icon name="map-pin" className="w-5 h-5 text-brand-l" /> Maceió, AL — Brasil</p>
          </div>
          <div className="space-y-3 text-tx2">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-tx3 mb-4">Links</h2>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-l transition-colors"><Icon name="instagram" className="w-5 h-5 text-brand-l" /> {INSTAGRAM_USER}</a>
            <a href={SISTEMA_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-l transition-colors"><Icon name="headphones" className="w-5 h-5 text-brand-l" /> Área do cliente</a>
            <a href="#app" className="flex items-center gap-3 hover:text-brand-l transition-colors"><Icon name="smartphone" className="w-5 h-5 text-brand-l" /> App para iPhone e Android</a>
            <span className="flex flex-wrap gap-2 mt-2">
              <a href={APP_IOS_URL} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-sm"><Icon name="download" className="w-5 h-5" /><span><small>Baixar na</small>App Store</span></a>
              <a href={APP_ANDROID_URL} target="_blank" rel="noopener noreferrer" className="store-btn store-btn-sm"><Icon name="download" className="w-5 h-5" /><span><small>Disponível no</small>Google Play</span></a>
            </span>
            <a href={AGENDAR} className="flex items-center gap-3 hover:text-brand-l transition-colors"><Icon name="calendar-clock" className="w-5 h-5 text-brand-l" /> Agendar demonstração</a>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <a href="/privacidade" className="text-tx3 hover:text-brand-l transition-colors">Política de Privacidade</a>
            <a href="/termos" className="text-tx3 hover:text-brand-l transition-colors">Termos de Serviço</a>
            <a href="/exclusao" className="text-tx3 hover:text-brand-l transition-colors">Exclusão de Dados</a>
          </div>
          <p className="text-tx3 text-sm text-center" suppressHydrationWarning>
            © {new Date().getFullYear()} Nerd Services® · L. Gustavo Gomes Galvão Tecnologia · CNPJ 26.356.334/0001-96
          </p>
        </div>
      </div>
    </footer>
  );
}
