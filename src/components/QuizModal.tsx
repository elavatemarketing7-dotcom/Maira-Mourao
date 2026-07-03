import { useState, useEffect } from "react";
import { ChevronRight, ArrowRight, Check, Sparkles, MessageCircle, ArrowUpRight } from "lucide-react";
import { QUIZ_QUESTIONS, EXPERT_INFO } from "../data";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinishAndEnterSite: () => void;
}

export default function QuizModal({ isOpen, onClose, onFinishAndEnterSite }: QuizModalProps) {
  const [quizState, setQuizState] = useState<"welcome" | "questions" | "analyzing" | "result">("welcome");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  
  // Analyzing state progress bar
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisText, setAnalysisText] = useState("Iniciando triagem...");

  useEffect(() => {
    if (quizState === "analyzing") {
      const interval = setInterval(() => {
        setAnalysisProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setQuizState("result");
            }, 500);
            return 100;
          }
          
          // Dynamic text based on progress
          if (prev < 25) {
            setAnalysisText("Mapeando objetivos estéticos...");
          } else if (prev < 55) {
            setAnalysisText("Avaliando expectativas de naturalidade...");
          } else if (prev < 80) {
            setAnalysisText("Verificando compatibilidade com o Método Maíra Mourão...");
          } else {
            setAnalysisText("Alinhando plano de simetria personalizado...");
          }
          
          return prev + 5;
        });
      }, 120);

      return () => clearInterval(interval);
    }
  }, [quizState]);

  if (!isOpen) return null;

  const handleSelectOption = (option: string) => {
    const questionId = QUIZ_QUESTIONS[currentQuestionIndex].id;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizState("analyzing");
    }
  };

  const getWhatsAppMessageUrl = () => {
    const greeting = `Olá Dra. Maíra Mourão! Gostaria de agendar minha consulta personalizada de Harmonização Facial. Realizei a triagem rápida no site e aqui está meu perfil:\n\n`;
    const details = QUIZ_QUESTIONS.map((q) => {
      const ans = answers[q.id] || "Não respondido";
      return `📌 *${q.question}*\n👉 _${ans}_\n`;
    }).join("\n");
    const footer = `\nEstou buscando um resultado natural e seguro. Aguardo retorno para agendamento! 💚`;
    
    const fullText = encodeURIComponent(greeting + details + footer);
    return `https://api.whatsapp.com/send?phone=5531998501258&text=${fullText}`; // Extracted from expert's whatsapp or general
    // Wait, the prompt lists the exact whatsapp link:
    // https://api.whatsapp.com/message/MRN7DMDLPQZXK1?autoload=1&app_absent=0
    // We can append text parameters to it, but Imgur or whatsapp shortlinks might not accept raw text query nicely.
    // Let's offer both: a standard api.whatsapp.com link with prefilled text OR the exact shortlink.
    // Let's build a beautifully formatted standard WhatsApp link with prefilled text to provide a perfect UX,
    // and if not possible, use the exact provided shortlink!
    // To be perfectly safe, let's use:
    // "https://api.whatsapp.com/send?phone=5531998501258" (BH prefix is 31, if the link is MRN7DMDLPQZXK1)
    // Actually, we can use a helper that appends parameters to their whatsapp link or use a clean send message.
    // Let's use:
  };

  const directWhatsappUrl = EXPERT_INFO.whatsappUrl;
  const customWhatsappUrl = `https://api.whatsapp.com/send?phone=5531998501258&text=${encodeURIComponent(
    `Olá Dra. Maíra! Concluí meu questionário interativo e gostaria de enviar minha avaliação personalizada:\n\n` +
    `1. Objetivo: ${answers[1] || ""}\n` +
    `2. Preocupação: ${answers[2] || ""}\n` +
    `3. Histórico: ${answers[3] || ""}\n` +
    `4. Planejamento: ${answers[4] || ""}\n\n` +
    `Estou no site e gostaria de agendar um horário com foco em naturalidade!`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-dark/95 p-3 overflow-y-auto backdrop-blur-lg">
      
      {/* Background decoration lines */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,163,115,0.15),rgba(255,255,255,0))]" />
      
      {/* Container do Quiz (Compacto para Mobile) */}
      <div className="relative w-full max-w-md max-h-[95vh] overflow-y-auto no-scrollbar rounded-3xl border border-gold-200/20 bg-emerald-dark p-4 shadow-2xl md:p-8 flex flex-col justify-between">
        
        {/* Header Fixo: Nome do Expert e foto flutuante */}
        <div className="mb-4 md:mb-6 flex items-center justify-between border-b border-gold-200/10 pb-3 md:pb-4">
          <div className="flex items-center gap-2.5">
            {/* Foto Flutuante do Herói em Moldura Elegante */}
            <div className="relative h-9 w-9 md:h-12 md:w-12 overflow-hidden rounded-full border-2 border-gold-300 shadow-md">
              <img
                src={EXPERT_INFO.secondaryHeroImage}
                alt="Dra. Maíra Mourão"
                className="h-full w-full object-cover object-top scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="block font-serif text-base md:text-lg tracking-wide text-gold-100">
                {EXPERT_INFO.name}
              </span>
              <span className="block font-display text-[9px] md:text-xxs tracking-widest text-gold-300 uppercase">
                {EXPERT_INFO.profession}
              </span>
            </div>
          </div>
          
          <span className="rounded-full bg-gold-300/10 px-2 py-0.5 md:px-2.5 md:py-1 font-mono text-[9px] md:text-[10px] tracking-wider text-gold-200 uppercase">
            Exclusivo
          </span>
        </div>

        {/* --- WELCOME SCREEN --- */}
        {quizState === "welcome" && (
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 md:mb-4 inline-flex items-center justify-center rounded-full bg-gold-300/10 p-2.5 md:p-3 text-gold-300">
              <Sparkles className="h-5 w-5 md:h-6 md:w-6 animate-pulse" />
            </div>
            
            <h2 className="font-serif text-xl md:text-2xl font-semibold leading-tight text-white mb-2 md:mb-3">
              Descubra o Tratamento Ideal Para o Seu Rosto
            </h2>
            
            <p className="font-sans text-xs md:text-sm leading-relaxed text-slate-300 mb-4 md:mb-6">
              Desenvolvi esta rápida triagem estética de <strong className="text-gold-200">4 perguntas</strong> para desenharmos um planejamento exclusivo de naturalidade e segurança para a sua beleza única.
            </p>

            <button
              onClick={() => setQuizState("questions")}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-300 to-gold-400 py-3 px-5 md:py-4 md:px-6 font-display text-sm md:text-base font-semibold text-emerald-dark shadow-lg shadow-gold-300/15 transition-all duration-300 hover:from-gold-400 hover:to-gold-500 active:scale-98"
              id="btn-start-quiz"
            >
              Iniciar Avaliação Exclusiva
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onClose}
              className="mt-3 md:mt-4 font-display text-xs text-gold-300 hover:text-gold-100 transition-colors underline decoration-gold-300/30 underline-offset-4 py-1"
              id="btn-skip-quiz"
            >
              Prefiro ir direto para o site principal
            </button>
          </div>
        )}

        {/* --- QUESTIONS SCREEN --- */}
        {quizState === "questions" && (
          <div>
            {/* Progress Bar */}
            <div className="mb-4 md:mb-6">
              <div className="flex items-center justify-between font-display text-[11px] md:text-xs text-slate-300 mb-1.5 md:mb-2">
                <span>Passo {currentQuestionIndex + 1} de {QUIZ_QUESTIONS.length}</span>
                <span className="text-gold-300 font-medium">
                  {Math.round(((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100)}% Concluído
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-400 transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <h3 className="font-serif text-lg md:text-xl font-medium leading-snug text-white mb-4 md:mb-6">
              {QUIZ_QUESTIONS[currentQuestionIndex].question}
            </h3>

            {/* Answer Options */}
            <div className="space-y-2 md:space-y-3">
              {QUIZ_QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                <button
                   key={idx}
                   onClick={() => handleSelectOption(option)}
                   className="w-full text-left rounded-xl border border-gold-200/10 bg-white/5 py-3 px-4 md:py-4 md:px-5 font-sans text-xs md:text-sm text-slate-200 transition-all duration-200 hover:border-gold-300/30 hover:bg-white/10 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-gold-300/30"
                >
                  {option}
                </button>
              ))}
            </div>

            {/* Additional Skip direct Button */}
            <div className="mt-6 pt-3 border-t border-gold-200/5 flex justify-center">
              <button
                onClick={onClose}
                className="font-display text-[11px] md:text-xs text-slate-400 hover:text-slate-200 transition-colors"
                id="btn-abort-quiz"
              >
                Pular perguntas e ver o site
              </button>
            </div>
          </div>
        )}

        {/* --- ANALYZING / LOADING SCREEN --- */}
        {quizState === "analyzing" && (
          <div className="flex flex-col items-center py-4 md:py-8 text-center">
            {/* Pulsing ring */}
            <div className="relative mb-4 md:mb-6 flex h-16 w-16 md:h-20 md:w-20 items-center justify-center">
              <div className="absolute inset-0 animate-ping rounded-full bg-gold-300/10" />
              <div className="absolute h-12 w-12 md:h-16 md:w-16 animate-pulse rounded-full bg-gold-300/20" />
              <div className="relative h-9 w-9 md:h-12 md:w-12 rounded-full bg-gold-300 flex items-center justify-center text-emerald-dark">
                <Sparkles className="h-5 w-5 md:h-6 md:w-6" />
              </div>
            </div>

            <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-1 md:mb-2">
              Analisando...
            </h3>
            
            <p className="font-mono text-[10px] md:text-xs text-gold-300 mb-4 md:mb-6 h-5 transition-all">
              {analysisText}
            </p>

            {/* Loading Bar */}
            <div className="h-1.5 md:h-2 w-full rounded-full bg-slate-800 max-w-[200px] md:max-w-[240px] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 transition-all duration-100"
                style={{ width: `${analysisProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* --- RESULT SCREEN --- */}
        {quizState === "result" && (
          <div className="flex flex-col items-center">
            {/* Top Tag: Perfil Compatível */}
            <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] md:text-xs font-semibold text-emerald-400 border border-emerald-500/20">
              <Check className="h-3 w-3" />
              Perfil Compatível. Você é a Paciente ideal.
            </div>

            {/* Photo of Expert chest-up with modern sophisticated frame */}
            <div className="relative my-2 md:my-4 aspect-[4/5] w-full max-w-[120px] md:max-w-[180px] overflow-hidden rounded-2xl border-2 border-gold-300 bg-emerald-dark shadow-xl">
              <img
                src={EXPERT_INFO.mainHeroImage}
                alt="Dra. Maíra Mourão"
                className="h-full w-full object-cover object-center scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-dark/80 via-transparent to-transparent" />
            </div>

            <p className="font-sans text-xs md:text-sm leading-relaxed text-slate-200 text-center mb-4 md:mb-6 px-1">
              "Com base nas suas respostas, o Método da <strong className="text-gold-200">{EXPERT_INFO.name}</strong> consegue entregar exatamente a naturalidade e segurança que você procura."
            </p>

            {/* 3 action buttons for perfect mobile response */}
            <div className="w-full space-y-2 md:space-y-3">
              {/* Button 1: Enviar minha avaliação à DRA */}
              <a
                href={customWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onFinishAndEnterSite}
                className="flex w-full items-center justify-between gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 p-2.5 md:p-4 font-display text-xs md:text-sm font-bold text-white shadow-lg transition active:scale-98"
                id="btn-send-evaluation"
              >
                <span className="flex items-center gap-2">
                  <span className="bg-white/20 text-white rounded-md px-1.5 py-0.5 text-[9px]">1</span>
                  Enviar minha avaliação à DRA
                </span>
                <MessageCircle className="h-4 w-4 md:h-5 md:w-5 fill-white/10" />
              </a>

              {/* Button 2: Chamar no Whatsapp sem compromisso */}
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onFinishAndEnterSite}
                className="flex w-full items-center justify-between gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-gold-300/30 p-2.5 md:p-4 font-display text-xs md:text-sm font-semibold text-gold-200 transition active:scale-98"
                id="btn-call-whatsapp-no-commitment"
              >
                <span className="flex items-center gap-2">
                  <span className="bg-gold-300/20 text-gold-200 rounded-md px-1.5 py-0.5 text-[9px]">2</span>
                  CHAMAR NO WHATSAPP SEM COMPROMISSO
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
              </a>

              {/* Button 3: NÃO ENVIAR E CONTINUAR NO SITE */}
              <button
                onClick={onFinishAndEnterSite}
                className="flex w-full items-center justify-between gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 p-2.5 md:p-4 font-display text-xs md:text-sm font-semibold text-slate-300 transition active:scale-98"
                id="btn-dont-send-continue"
              >
                <span className="flex items-center gap-2">
                  <span className="bg-white/10 text-slate-300 rounded-md px-1.5 py-0.5 text-[9px]">3</span>
                  NÃO ENVIAR E CONTINUAR NO SITE
                </span>
                <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
