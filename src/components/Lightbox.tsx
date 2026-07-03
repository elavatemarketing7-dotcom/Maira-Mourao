import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: { url: string; alt?: string; caption?: string }[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  isOpen,
  onClose,
  images,
  currentIndex,
  onPrev,
  onNext,
}: LightboxProps) {
  // Prevent background scrolling when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 px-4 backdrop-blur-md transition-opacity duration-300">
      {/* Top controls */}
      <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-6 text-white">
        <span className="font-display text-sm text-gold-200">
          {currentIndex + 1} / {images.length}
        </span>
        <button
          onClick={onClose}
          className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 active:scale-95"
          id="btn-close-lightbox"
          aria-label="Fechar visualização"
        >
          <X size={24} />
        </button>
      </div>

      {/* Main Image Container */}
      <div className="relative flex max-h-[80vh] w-full max-w-4xl items-center justify-center">
        {/* Previous Button */}
        {images.length > 1 && (
          <button
            onClick={onPrev}
            className="absolute left-2 z-10 rounded-full bg-black/40 p-3 text-white transition hover:bg-black/60 active:scale-95 md:left-4"
            id="btn-prev-lightbox"
            aria-label="Imagem anterior"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        <img
          src={currentImage.url}
          alt={currentImage.alt || "Resultado de Harmonização Facial"}
          className="max-h-[75vh] max-w-full rounded-lg object-contain shadow-2xl transition-transform duration-300"
          referrerPolicy="no-referrer"
        />

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={onNext}
            className="absolute right-2 z-10 rounded-full bg-black/40 p-3 text-white transition hover:bg-black/60 active:scale-95 md:right-4"
            id="btn-next-lightbox"
            aria-label="Próxima imagem"
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>

      {/* Caption footer */}
      {currentImage.caption && (
        <div className="mt-4 max-w-md text-center text-gold-100">
          <p className="font-serif italic text-lg">{currentImage.caption}</p>
        </div>
      )}

      {/* Tap out-of-bounds helper */}
      <div className="absolute inset-0 -z-10 cursor-zoom-out" onClick={onClose} />
    </div>
  );
}
