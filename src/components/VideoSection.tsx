import { Sparkles, Volume2, VolumeX } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function VideoSection() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <section id="procedimento-video" className="relative bg-[#0f0f0f] py-16 px-4 md:py-24 border-y border-white/5">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          
          {/* Text Content Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-300/10 px-3 py-1 font-display text-xs font-semibold text-[#C2A378]">
              <Sparkles className="h-3.5 w-3.5" />
              Sessão de Apresentação
            </div>
            
            <h2 className="font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
              A Arte do Rejuvenescimento Natural
            </h2>
            
            <p className="font-sans text-base leading-relaxed text-white/70">
              Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores. Veja o procedimento real ao lado e sinta a diferença de ser cuidada por quem entende que sua beleza é única.
            </p>

            <div className="flex items-center gap-3 font-display text-sm font-medium text-[#C2A378]">
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4 text-white/40" />
                  <span className="text-white/50 text-xs">Áudio desativado (toque para ativar)</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#C2A378] animate-bounce" />
                  <span className="text-white/80 text-xs">Áudio ativado • Sinta a experiência</span>
                </>
              )}
            </div>
          </div>

          {/* Video / Player Column */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808] shadow-2xl">
              {/* Media Container */}
              <div className="aspect-video w-full relative bg-black flex items-center justify-center">
                <video
                  ref={videoRef}
                  src="https://i.imgur.com/zyfICVq.mp4"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="h-full max-h-full w-auto object-contain z-10 relative"
                />
                
                {/* Blurred Video Background for ultra-elegant cinematic look */}
                <div className="absolute inset-0 opacity-20 blur-2xl scale-110 pointer-events-none hidden sm:block">
                  <video
                    src="https://i.imgur.com/zyfICVq.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Sound Controller Overlay */}
                <div className="absolute bottom-4 right-4 z-20">
                  <button
                    onClick={toggleMute}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 border border-white/20 text-white backdrop-blur-md shadow-lg transition duration-300 hover:scale-110 hover:bg-black/80 hover:border-[#C2A378] active:scale-95"
                    id="btn-toggle-mute"
                    aria-label={isMuted ? "Ativar som" : "Desativar som"}
                    title={isMuted ? "Ativar som" : "Desativar som"}
                  >
                    {isMuted ? (
                      <VolumeX className="h-5 w-5 text-white/80" />
                    ) : (
                      <Volume2 className="h-5 w-5 text-[#C2A378] animate-pulse" />
                    )}
                  </button>
                </div>

                {/* Subtle "Tap for sound" banner when muted */}
                {isMuted && (
                  <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
                    <span className="font-display text-[10px] font-semibold tracking-wider text-white uppercase bg-black/60 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      Clique para ativar o som 🔊
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
