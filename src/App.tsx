import { useState, useRef, useEffect } from "react";
import { 
  MessageCircle, 
  Instagram, 
  MapPin, 
  Calendar, 
  Award, 
  Sparkles, 
  ShieldCheck, 
  Check, 
  ChevronRight, 
  Heart, 
  Star, 
  Volume2, 
  Compass, 
  ArrowRight, 
  Clock, 
  Phone, 
  Menu, 
  X 
} from "lucide-react";
import QuizModal from "./components/QuizModal";
import VideoSection from "./components/VideoSection";
import Lightbox from "./components/Lightbox";
import { 
  EXPERT_INFO, 
  PROVAS_SOCIAIS, 
  HARMONIZACAO_DE_CORACAO, 
  COMENTARIOS_PACIENTES, 
  DIFERENCIAIS, 
  PASSOS_CONSULTA 
} from "./data";

// Custom hook to automatically and smoothly scroll horizontally at a normal speed
function useAutoScroll() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    let scrollPos = container.scrollLeft;
    let isInteracting = false;
    let resumeTimeout: any = null;

    const onStartInteracting = () => {
      isInteracting = true;
      if (resumeTimeout) clearTimeout(resumeTimeout);
    };

    const onEndInteracting = () => {
      if (resumeTimeout) clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        isInteracting = false;
        scrollPos = container.scrollLeft;
        lastTime = performance.now();
      }, 1500); // Resume auto scrolling 1.5 seconds after interaction ends
    };

    const onScroll = () => {
      if (isInteracting) {
        scrollPos = container.scrollLeft;
      }
    };

    container.addEventListener("mouseenter", onStartInteracting, { passive: true });
    container.addEventListener("mouseleave", onEndInteracting, { passive: true });
    container.addEventListener("touchstart", onStartInteracting, { passive: true });
    container.addEventListener("touchend", onEndInteracting, { passive: true });
    container.addEventListener("scroll", onScroll, { passive: true });

    const runScroll = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      // Avoid huge jump on background tabs
      const safeDelta = Math.min(delta, 100);

      if (!isInteracting) {
        // Normal, elegant speed: ~0.04px/ms (40px/s)
        scrollPos += 0.04 * safeDelta;
        
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (scrollPos >= maxScroll - 1) {
          scrollPos = 0;
        }
        
        container.scrollLeft = scrollPos;
      }

      animationFrameId = requestAnimationFrame(runScroll);
    };

    animationFrameId = requestAnimationFrame(runScroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      container.removeEventListener("mouseenter", onStartInteracting);
      container.removeEventListener("mouseleave", onEndInteracting);
      container.removeEventListener("touchstart", onStartInteracting);
      container.removeEventListener("touchend", onEndInteracting);
      container.removeEventListener("scroll", onScroll);
    };
  }, []);

  return ref;
}

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(true);
  const galleryProvasSociaisRef = useAutoScroll();
  const galleryHarmonizacaoRef = useAutoScroll();
  const galleryComentariosRef = useAutoScroll();

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: { url: string; alt?: string; caption?: string }[];
    currentIndex: number;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
  });

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openLightbox = (images: { url: string; alt?: string; caption?: string }[], index: number) => {
    setLightboxState({
      isOpen: true,
      images,
      currentIndex: index,
    });
  };

  const handlePrevImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
    }));
  };

  const handleNextImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length,
    }));
  };

  return (
    <div className="min-h-screen bg-[#080808] font-sans text-white/90 antialiased overflow-x-hidden selection:bg-gold-300 selection:text-black">
      
      {/* 
        QUIZ OVERLAY (SOBREPOSTO AO SITE PRINCIPAL)
        The main site renders beautifully blurred or darkened behind it.
      */}
      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)}
        onFinishAndEnterSite={() => setIsQuizOpen(false)}
      />

      {/* --- PREMIUM FLOATING TICKER (LOGRADOURO PASSANDO DEVAGAR) --- */}
      <div className="relative w-full overflow-hidden bg-[#080808] py-2.5 border-b border-gold-300/20 text-white select-none">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-display text-xxs uppercase tracking-[0.25em] text-gold-200">
          <span>✨ {EXPERT_INFO.name} • {EXPERT_INFO.profession} ✨</span>
          <span>💎 EXCLUSIVIDADE • NATURALIDADE • SEGURANÇA 💎</span>
          <span>💚 HARMONIZAÇÃO DE CORAÇÃO 💚</span>
          <span>📍 ATENDIMENTO EM BELO HORIZONTE - CRBM-MG 📍</span>
          <span>✨ AVALIAÇÃO FACIAL PERSONALIZADA ✨</span>
          {/* Duplicate for infinite loop */}
          <span>✨ {EXPERT_INFO.name} • {EXPERT_INFO.profession} ✨</span>
          <span>💎 EXCLUSIVIDADE • NATURALIDADE • SEGURANÇA 💎</span>
          <span>💚 HARMONIZAÇÃO DE CORAÇÃO 💚</span>
          <span>📍 ATENDIMENTO EM BELO HORIZONTE - CRBM-MG 📍</span>
          <span>✨ AVALIAÇÃO FACIAL PERSONALIZADA ✨</span>
        </div>
      </div>

      {/* --- STICKY NAV MENU (LOGRADOURO DE DIRECIONAIS / QUICK-TAP LINKS) --- */}
      <header className="sticky top-0 z-40 bg-[#080808]/90 backdrop-blur-md border-b border-white/10 py-4 px-4 shadow-sm transition-all">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          {/* Left: Signature logo of the Hero */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
            className="cursor-pointer group flex flex-col"
            id="logo-brand"
          >
            <span className="font-serif text-xl font-bold tracking-wide text-white">
              {EXPERT_INFO.name}
            </span>
            <span className="font-signature text-2xl -mt-2 text-[#C2A378] self-end pr-2 transition-transform duration-300 group-hover:scale-105">
              Harmonização Facial
            </span>
          </div>

          {/* Right: Scrolling touch logradouro menu of directionals */}
          <nav className="flex max-w-[65%] items-center overflow-x-auto no-scrollbar py-1 gap-1.5 scroll-smooth whitespace-nowrap lg:max-w-none">
            <button
              onClick={() => scrollToSection("quem-sou-eu")}
              className="rounded-full px-3.5 py-1.5 font-display text-xs font-semibold text-white/80 hover:text-[#C2A378] hover:bg-white/5 transition active:scale-95"
              id="nav-about"
            >
              Sobre Mim
            </button>
            <button
              onClick={() => scrollToSection("resultados")}
              className="rounded-full px-3.5 py-1.5 font-display text-xs font-semibold text-white/80 hover:text-[#C2A378] hover:bg-white/5 transition active:scale-95"
              id="nav-results"
            >
              Prova Visual
            </button>
            <button
              onClick={() => scrollToSection("harmonizacao-coracao")}
              className="rounded-full px-3.5 py-1.5 font-display text-xs font-semibold text-white/80 hover:text-[#C2A378] hover:bg-white/5 transition active:scale-95"
              id="nav-heart"
            >
              Harmonização de 💚
            </button>
            <button
              onClick={() => scrollToSection("onde-encontrar")}
              className="rounded-full px-3.5 py-1.5 font-display text-xs font-semibold text-white/80 hover:text-[#C2A378] hover:bg-white/5 transition active:scale-95"
              id="nav-map"
            >
              Onde nos Encontrar
            </button>
            <button
              onClick={() => scrollToSection("comentarios")}
              className="rounded-full px-4 py-1.5 bg-[#C2A378] font-display text-xs font-semibold text-black hover:bg-gold-400 transition active:scale-95 shadow-sm"
              id="nav-contact"
            >
              Contato
            </button>
          </nav>
        </div>
      </header>

      {/* --- SECTION 1: HERO (PRIMEIRA DOBRA) --- */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#0f0f0f] to-[#080808] py-16 px-4 md:py-24">
        
        {/* Absolute Background Accent blobs */}
        <div className="absolute top-1/4 right-0 -z-10 h-72 w-72 rounded-full bg-gold-300/5 blur-3xl" />
        <div className="absolute bottom-1/4 left-0 -z-10 h-80 w-80 rounded-full bg-gold-200/5 blur-3xl" />

        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Copy Column */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold-300/10 px-4 py-1.5 font-display text-xs font-semibold text-[#C2A378]">
                <Sparkles className="h-4 w-4" />
                BH • CRBM-MG ATIVO
              </div>

              <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
                Eu sou a <span className="text-[#C2A378] font-medium italic block sm:inline">{EXPERT_INFO.name}</span>. Redefino traços com sensibilidade e respeito à sua essência.
              </h1>

              <p className="font-sans text-lg leading-relaxed text-white/70 max-w-xl">
                Minha missão é entregar resultados sofisticados, elegantes e naturais, resgatando a sua melhor versão sem exageros ou descaracterização, em um ambiente de total segurança clínica.
              </p>

              {/* CTA Block */}
              <div className="space-y-3">
                <a
                  href={EXPERT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-pulse-gold group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-8 py-5 font-display text-base font-bold text-white shadow-xl shadow-emerald-500/10 transition-all active:scale-98"
                  id="cta-hero-whatsapp"
                >
                  <MessageCircle className="h-5 w-5 fill-white/10" />
                  Agendar Consulta no WhatsApp
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                
                <p className="font-display text-xs text-white/40 pl-2">
                  *Primeira conversa sem compromisso de fechamento.
                </p>
              </div>

              {/* Quick Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold text-[#C2A378]">100%</span>
                  <span className="font-display text-xxs uppercase tracking-wider text-white/50">Naturalidade</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold text-[#C2A378]">Savassi</span>
                  <span className="font-display text-xxs uppercase tracking-wider text-white/50">Belo Horizonte</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold text-[#C2A378]">Premium</span>
                  <span className="font-display text-xxs uppercase tracking-wider text-white/50">Insumos Mundiais</span>
                </div>
              </div>
            </div>

            {/* Hero Image Column with unique premium frame */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-3xl border-[3px] border-[#C2A378] bg-[#080808] shadow-2xl">
                <img
                  src={EXPERT_INFO.mainHeroImage}
                  alt="Dra. Maíra Mourão - Harmonização Facial"
                  className="h-full w-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Micro-Badge */}
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[#080808]/90 p-4 text-white backdrop-blur-md border border-white/10">
                  <span className="block font-serif text-sm text-gold-100">
                    "A beleza real não necessita de exageros, apenas de cuidado."
                  </span>
                  <span className="block font-signature text-lg text-[#C2A378] text-right mt-1">
                    {EXPERT_INFO.name}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- PRESENTATION VIDEO SECTION (COMPLETED AT TOP PER USER REQUEST) --- */}
      <VideoSection />

      {/* --- SECTION 2: QUEM SOU EU (AUTORIDADE PESSOAL) --- */}
      <section id="quem-sou-eu" className="relative bg-[#080808] py-16 px-4 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Foto da Expert Column */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
              <div className="relative">
                {/* Soft natural golden shadow backplate */}
                <div className="absolute -inset-2 rounded-3xl bg-gold-300/10 blur-xl" />
                
                <div className="relative overflow-hidden rounded-3xl border border-[#C2A378]/30 shadow-xl max-w-[340px]">
                  <img
                    src={EXPERT_INFO.secondaryHeroImage}
                    alt="Dra. Maíra Mourão Atendimento"
                    className="w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-center">
                    <span className="font-display text-xs text-gold-200 tracking-widest uppercase">
                      Autoridade & Cuidado Humano
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Biography Copy Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-[#C2A378]">
                Sobre a Especialista
              </span>
              
              <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
                Dedicada a Realçar o Melhor do Seu Olhar de Forma Única
              </h2>

              <p className="font-sans text-base leading-relaxed text-white/70">
                Olá, eu sou a <strong>Dra. Maíra Mourão</strong>. Minha atuação em Harmonização Facial em Belo Horizonte (CRBM-MG) baseia-se em um pilar fundamental: <strong>anatomia precisa e olhar refinado</strong>.
              </p>

              <p className="font-sans text-base leading-relaxed text-white/70">
                Acredito que os procedimentos injetáveis devem resgatar o viço, o contorno e a leveza do rosto que o tempo suavizou. Trabalho para que minhas pacientes se olhem no espelho e digam "estou linda e descansada", e nunca "mudei totalmente minhas feições".
              </p>

              {/* Bullet points com diferenciais */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-300/10 text-[#C2A378]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-white">Avaliação Individualizada e Tridimensional</h4>
                    <p className="font-sans text-xs text-white/50">Estudo estático e dinâmico da sua face antes de qualquer aplicação.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-300/10 text-[#C2A378]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-white">Uso de Insumos Altamente Premium</h4>
                    <p className="font-sans text-xs text-white/50">Apenas marcas referências globais que garantem maior biocompatibilidade e durabilidade.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-300/10 text-[#C2A378]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-white">Acompanhamento Atencioso Pós-Sessão</h4>
                    <p className="font-sans text-xs text-white/50">Suporte integral para você se sentir cuidada e segura em todas as fases do tratamento.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- SECTION 3: RESULTADOS REAIS (PROVA VISUAL FORTE) --- */}
      <section id="resultados" className="relative bg-[#0f0f0f] py-16 px-4 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-6xl text-center space-y-6 mb-12">
          <span className="font-display text-xs font-bold uppercase tracking-widest text-[#C2A378]">
            Galeria de Resultados
          </span>
          
          <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Provas Visuais de Naturalidade
          </h2>
          
          <p className="mx-auto max-w-xl font-sans text-sm text-white/60">
            Toque em qualquer imagem para abrir a visualização em tela cheia (Lightbox) e observar os detalhes e a sutileza dos procedimentos.
          </p>
        </div>

        {/* Slider de Provas Sociais */}
        <div className="mx-auto max-w-6xl px-2">
          <div 
            ref={galleryProvasSociaisRef}
            className="flex gap-4 overflow-x-auto pb-6 px-2 no-scrollbar"
          >
            {PROVAS_SOCIAIS.map((item, index) => (
              <div 
                key={item.id}
                onClick={() => openLightbox(PROVAS_SOCIAIS, index)}
                className="min-w-[260px] sm:min-w-[300px] group relative cursor-zoom-in overflow-hidden rounded-2xl border border-white/5 bg-[#1a1a1a] p-1 shadow-md transition hover:scale-[1.02] active:scale-[0.98]"
                id={`social-proof-card-${item.id}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-900">
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
                  
                  {/* Small Zoom Icon Indicator */}
                  <div className="absolute bottom-2 right-2 rounded-lg bg-black/40 p-1.5 text-white backdrop-blur-sm opacity-0 transition group-hover:opacity-100">
                    <Compass className="h-4 w-4" />
                  </div>
                </div>
                
                <span className="block py-2 text-center font-display text-[11px] font-medium text-white/40">
                  Resultado Exclusivo
                </span>
              </div>
            ))}
          </div>

          {/* Aviso discreto solicitado */}
          <p className="mt-8 text-center font-sans text-xs italic text-white/40">
            *Resultados podem variar de pessoa para pessoa. Fotos autorizadas pelas pacientes.
          </p>
        </div>
      </section>

      {/* --- SECTION 4: POR QUE CONFIAR EM MIM --- */}
      <section id="por-que-confiar" className="relative bg-[#080808] py-16 px-4 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#C2A378]">
              Diferenciais de Excelência
            </span>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Por que me escolher para cuidar da sua face?
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIFERENCIAIS.map((item, idx) => (
              <div 
                key={idx}
                className="rounded-2xl border border-white/5 bg-[#161616] p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow"
                id={`diferencial-card-${idx}`}
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-300/10 text-[#C2A378]">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-white/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 5: CTA INTERMEDIÁRIO --- */}
      <section className="relative overflow-hidden bg-[#0f0f0f] py-16 px-4 text-center text-white border-y border-white/5">
        {/* Background visual graphics */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(194,163,120,0.08),transparent)]" />
        
        <div className="relative mx-auto max-w-3xl space-y-6">
          <Heart className="mx-auto h-8 w-8 text-[#C2A378] animate-pulse" />
          
          <h2 className="font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
            Sua autoestima e bem-estar não precisam ser deixados para depois.
          </h2>
          
          <p className="font-sans text-base text-white/70 max-w-lg mx-auto">
            Vamos alinhar as melhores opções de tratamentos de forma honesta, sem pressa e focada no seu conforto.
          </p>

          <div className="pt-4">
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-[#C2A378] hover:bg-gold-400 px-8 py-4.5 font-display text-base font-bold text-black shadow-lg transition active:scale-98"
              id="cta-intermediate-whatsapp"
            >
              <MessageCircle className="h-5 w-5 fill-black/10" />
              Chamar no WhatsApp sem Compromisso
            </a>
          </div>
        </div>
      </section>

      {/* --- SECTION 6: COMO FUNCIONA A PRIMEIRA CONSULTA --- */}
      <section id="como-funciona" className="relative bg-[#080808] py-16 px-4 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#C2A378]">
              O Fluxo do Seu Cuidado
            </span>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Como funciona a sua jornada conosco?
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {PASSOS_CONSULTA.map((step, idx) => (
              <div 
                key={idx}
                className="relative rounded-2xl border border-white/5 bg-[#1a1a1a] p-8 shadow-sm hover:shadow-md transition"
                id={`passo-consulta-card-${idx}`}
              >
                {/* Step Number Backdrop */}
                <span className="absolute right-6 top-6 font-display text-5xl font-black text-gold-300/5">
                  {step.step}
                </span>

                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-300/10 font-mono text-xs font-bold text-[#C2A378]">
                  PASSO {step.step}
                </div>

                <h3 className="font-serif text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                
                <p className="font-sans text-sm leading-relaxed text-white/50">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 7: MAIS PROVAS - "HARMONIZAÇÃO DE 💚" --- */}
      <section id="harmonizacao-coracao" className="relative bg-[#0f0f0f] py-16 px-4 md:py-24 border-b border-white/5">
        <div className="mx-auto max-w-6xl">
          
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-display text-xs font-semibold text-emerald-400 border border-emerald-500/20">
              <Heart className="h-3.5 w-3.5 fill-emerald-500" />
              Harmonização de 💚
            </div>
            
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Nossa dedicação vai além da técnica
            </h2>
            
            <p className="mx-auto max-w-xl font-sans text-sm text-white/60">
              Veja registros dos nossos bastidores, do cotidiano de atendimento e do amor aplicado em cada consulta individual.
            </p>
          </div>

          {/* Horizontal touch slider scroll of the 5 heart images */}
          <div 
            ref={galleryHarmonizacaoRef}
            className="flex gap-4 overflow-x-auto pb-6 px-2 no-scrollbar"
          >
            {HARMONIZACAO_DE_CORACAO.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(HARMONIZACAO_DE_CORACAO, index)}
                className="min-w-[260px] sm:min-w-[300px] cursor-zoom-in rounded-2xl overflow-hidden border border-white/5 bg-[#1a1a1a] p-1.5 shadow-md transition hover:scale-[1.01]"
                id={`heart-proof-card-${item.id}`}
              >
                <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-900">
                  <img
                    src={item.url}
                    alt={item.caption}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="font-sans text-xs font-semibold text-gold-200">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- SECTION 8: ÁREA DE COMENTÁRIOS DE PACIENTES (FEEDBACKS) --- */}
      <section id="comentarios" className="relative bg-[#080808] py-16 px-4 md:py-24 border-t border-white/5">
        <div className="mx-auto max-w-6xl">
          
          <div className="text-center space-y-4 mb-12">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#C2A378]">
              O que dizem as nossas pacientes
            </span>
            
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              Mensagens que Transformam o Nosso Dia
            </h2>
            
            <p className="mx-auto max-w-lg font-sans text-sm text-white/50">
              A maior prova de confiança são as avaliações espontâneas e os sorrisos compartilhados após a finalização do protocolo.
            </p>
          </div>

          {/* Slider de Comentários de Pacientes */}
          <div 
            ref={galleryComentariosRef}
            className="flex gap-4 overflow-x-auto pb-6 px-2 no-scrollbar"
          >
            {COMENTARIOS_PACIENTES.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(COMENTARIOS_PACIENTES, index)}
                className="min-w-[220px] sm:min-w-[260px] cursor-zoom-in overflow-hidden rounded-2xl border border-white/5 bg-[#1a1a1a] p-2 shadow-sm transition hover:scale-[1.02] active:scale-[0.98]"
                id={`comment-card-${item.id}`}
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-auto rounded-lg object-contain bg-white"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- EXTRA SECTION: MAPA DO ENDEREÇO DA CLÍNICA --- */}
      <section id="onde-encontrar" className="relative bg-[#080808] py-16 px-4 text-white border-t border-white/5">
        <div className="mx-auto max-w-6xl">
          
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            
            {/* Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-300/15 px-3 py-1 font-display text-xs font-semibold text-gold-200 border border-white/10">
                <MapPin className="h-3.5 w-3.5" />
                Localização Premium
              </div>

              <h2 className="font-serif text-3xl font-bold text-white leading-tight">
                Facilidade para você nos encontrar em Belo Horizonte
              </h2>

              <p className="font-sans text-sm leading-relaxed text-white/60">
                Nosso consultório está localizado em uma das áreas mais nobres, seguras e de fácil acesso de BH, estruturado com máximo conforto, privacidade e sofisticação para o seu atendimento exclusivo.
              </p>

              {/* Card de Endereço */}
              <div className="rounded-2xl border border-white/5 bg-[#1a1a1a] p-5 space-y-4">
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-[#C2A378] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-semibold text-gold-100">Endereço Executivo</h4>
                    <p className="font-sans text-xs text-white/70 mt-0.5">
                      Savassi, Belo Horizonte - MG, Brasil
                    </p>
                    <p className="font-sans text-xxs text-white/40 mt-1">
                      Registro profissional no Conselho Regional de Biomedicina: CRBM-MG
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2 border-t border-white/5">
                  <Clock className="h-5 w-5 text-[#C2A378] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-semibold text-gold-100">Funcionamento</h4>
                    <p className="font-sans text-xs text-white/70 mt-0.5">
                      Segunda a Sexta: Com agendamento prévio individual.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Maps button */}
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Savassi,Belo+Horizonte,MG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C2A378] hover:bg-gold-400 px-6 py-3 font-display text-xs font-bold text-black transition active:scale-95"
                  id="btn-open-google-maps"
                >
                  <Compass className="h-4 w-4" />
                  ABRIR NO GOOGLE MAPS PARA NAVEGAR
                </a>
              </div>
            </div>

            {/* Map Column */}
            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
                {/* Elegant, high contrast custom maps iframe placeholder pointing to Savassi BH */}
                <iframe
                  title="Mapa de localização Savassi Belo Horizonte"
                  src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d15001.37191799781!2d-43.943615438865615!3d-19.931006509983403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa6998fc0fa3839%3A0x6fb247858cfa4325!2sSavassi%2C%20Belo%20Horizonte%20-%20MG%2C%2030130-148!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                  className="absolute inset-0 h-full w-full border-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>
          
        </div>
      </section>

      {/* --- SECTION 9: CTA FINAL (DECISÃO) --- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#080808] to-[#0f0f0f] py-16 px-4 text-center md:py-24 border-t border-white/5">
        
        {/* Decorative elements */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C2A378] to-transparent" />

        <div className="relative mx-auto max-w-3xl space-y-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-300/10 text-[#C2A378]">
            <Sparkles className="h-6 w-6" />
          </div>

          <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Pronta para redefinir a sua relação com o espelho?
          </h2>

          <p className="mx-auto max-w-xl font-sans text-base text-white/70">
            Dê o primeiro passo para resgatar sua autoconfiança de forma segura, elegante e totalmente natural. Estou pronta para receber você e planejar o seu cuidado com a atenção que você merece.
          </p>

          <div className="pt-4 space-y-4">
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-gold group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 px-10 py-5 font-display text-base font-bold text-white shadow-xl transition active:scale-98"
              id="cta-final-decision-whatsapp"
            >
              <MessageCircle className="h-5 w-5 fill-white/10" />
              Agendar Minha Consulta de Avaliação
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <p className="font-display text-xs text-white/40">
              *BH • Atendimento individualizado sob agendamento prévio.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECTION 10: RODAPÉ SIMPLES --- */}
      <footer className="bg-[#080808] py-12 px-6 text-center text-white border-t border-white/10">
        <div className="mx-auto max-w-5xl space-y-6">
          
          {/* Logo signature area */}
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold tracking-wider text-gold-100">
              {EXPERT_INFO.name}
            </span>
            <span className="font-signature text-3xl text-[#C2A378] mt-1">
              Harmonização Facial
            </span>
          </div>

          <p className="mx-auto max-w-md font-sans text-xs text-white/40 leading-relaxed">
            Profissional devidamente inscrita no Conselho de Classe Regional. Atendimento ético e estritamente personalizado de Harmonização Facial em Belo Horizonte (BH), MG.
          </p>

          {/* Direct link to Instagram */}
          <div className="flex justify-center gap-4 pt-2">
            <a
              href={EXPERT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 px-5 py-2.5 font-display text-xs text-gold-200 transition"
              id="footer-instagram-link"
            >
              <Instagram className="h-4 w-4" />
              Acompanhar no Instagram @dramairamourao
            </a>
          </div>

          <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between font-display text-[10px] uppercase tracking-wider text-white/30">
            <span>© 2026 {EXPERT_INFO.name}. Todos os direitos reservados.</span>
            <span className="mt-2 sm:mt-0">Desenvolvido com foco em naturalidade e alta conversão</span>
          </div>

        </div>
      </footer>

      {/* --- MAIN LIGHTBOX MODAL --- */}
      <Lightbox
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState((prev) => ({ ...prev, isOpen: false }))}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />

    </div>
  );
}
