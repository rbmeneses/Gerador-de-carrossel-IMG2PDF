import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  MessageSquare, 
  Repeat2, 
  Send, 
  Wifi, 
  Battery, 
  Signal, 
  Camera, 
  User, 
  CheckCircle2,
  FileText
} from 'lucide-react';
import { CarouselImage, PageFormat } from '../types';

interface PhoneSimulatorProps {
  images: CarouselImage[];
  format: PageFormat;
  profileName: string;
  profileTitle: string;
}

export default function PhoneSimulator({ 
  images, 
  format,
  profileName,
  profileTitle
}: PhoneSimulatorProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [time, setTime] = useState('12:00');

  // Update time based on real time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Reset index if image list shrinks and index is out of bounds
  useEffect(() => {
    if (currentIndex >= images.length) {
      setCurrentIndex(Math.max(0, images.length - 1));
    }
  }, [images.length, currentIndex]);

  const nextSlide = () => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Determine aspect ratio class based on format
  const getAspectRatioClass = () => {
    switch (format) {
      case 'square':
        return 'aspect-square';
      case 'portrait-linkedin':
        return 'aspect-[4/5]';
      case 'original':
      default:
        return 'aspect-video'; // Default preview if original has varying sizes
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-4 select-none">
      <div className="text-center mb-4 hidden md:block">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Prévia em Tempo Real (Android Mockup)
        </span>
      </div>

      {/* Realistic Smartphone Frame (Android Material You Style) */}
      <div className="relative w-[340px] h-[680px] bg-neutral-950 rounded-[48px] p-3.5 shadow-2xl border-4 border-neutral-800 ring-12 ring-neutral-900 ring-offset-2 flex flex-col overflow-hidden">
        
        {/* Notch / Front Camera */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-neutral-950 rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-3.5 h-3.5 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-950"></div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="h-7 px-6 pt-1 flex items-center justify-between text-white text-xs font-medium z-40">
          <span>{time}</span>
          <div className="flex items-center gap-1.5">
            <Signal size={12} className="text-white" />
            <Wifi size={12} className="text-white" />
            <div className="flex items-center gap-0.5">
              <Battery size={14} className="text-white" />
            </div>
          </div>
        </div>

        {/* Screen Content - Mimicking LinkedIn feed */}
        <div className="flex-1 bg-slate-100 rounded-[34px] overflow-hidden flex flex-col text-slate-900 text-sm">
          
          {/* Mock LinkedIn App Header */}
          <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                in
              </div>
              <div className="font-semibold text-xs text-slate-800">LinkedIn Mobile</div>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          </div>

          {/* Feed Content Area */}
          <div className="flex-1 overflow-y-auto bg-slate-200 p-2 space-y-2 scrollbar-none">
            
            {/* The Main LinkedIn Post Card */}
            <div className="bg-white rounded-xl shadow-xs overflow-hidden flex flex-col">
              
              {/* Post Header */}
              <div className="p-3 flex items-start justify-between">
                <div className="flex gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 overflow-hidden shrink-0">
                    <User size={22} className="text-slate-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-slate-900 flex items-center gap-1">
                      {profileName || 'Seu Nome'}
                      <CheckCircle2 size={12} className="text-indigo-600 fill-indigo-600" />
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight line-clamp-1">
                      {profileTitle || 'Criador de Conteúdo'}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5 flex items-center gap-1">
                      <span>Agora mesmo</span>
                      <span>•</span>
                      <span>🌐</span>
                    </div>
                  </div>
                </div>
                <button className="text-indigo-600 text-xs font-bold px-2 py-1 rounded-sm hover:bg-indigo-50">
                  + Seguir
                </button>
              </div>

              {/* Post Description */}
              <div className="px-3 pb-2 text-[11px] text-slate-800 leading-normal">
                🚀 Acabei de criar esse carrossel incrível usando meu celular Android! 📱
                <br />
                <span className="text-indigo-600 font-medium">#linkedin #carrossel #produtividade #design</span>
              </div>

              {/* The Carousel Widget */}
              <div className="relative bg-neutral-900 w-full overflow-hidden flex flex-col justify-center">
                {images.length > 0 ? (
                  <div className={`relative w-full ${getAspectRatioClass()} flex items-center justify-center overflow-hidden`}>
                    
                    {/* Slides */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={images[currentIndex].id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <img 
                          src={images[currentIndex].previewUrl} 
                          alt={`Slide ${currentIndex + 1}`}
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Left/Right Buttons */}
                    {images.length > 1 && (
                      <>
                        <button 
                          onClick={prevSlide}
                          className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 z-20"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button 
                          onClick={nextSlide}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 z-20"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </>
                    )}

                    {/* Counter Badge */}
                    <div className="absolute top-2.5 right-2.5 bg-black/75 text-white text-[9px] font-bold px-2 py-0.5 rounded-full z-20">
                      {currentIndex + 1} / {images.length}
                    </div>

                    {/* Swipe indicator bar at bottom of card */}
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-20">
                      {images.map((_, idx) => (
                        <div 
                          key={idx}
                          className={`h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-4 bg-indigo-500' : 'w-1 bg-white/40'}`}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Empty state for preview */
                  <div className="aspect-square bg-neutral-800 flex flex-col items-center justify-center text-center p-6 text-neutral-400">
                    <div className="w-12 h-12 rounded-full bg-neutral-700 flex items-center justify-center mb-3">
                      <FileText size={24} className="text-neutral-500" />
                    </div>
                    <span className="text-xs font-semibold text-neutral-300">Sem imagens carregadas</span>
                    <p className="text-[10px] mt-1 text-neutral-500 max-w-[200px]">
                      Adicione fotos ou prints no painel ao lado para ver o carrossel interativo aqui.
                    </p>
                  </div>
                )}
              </div>

              {/* LinkedIn Post Status (Likes Count) */}
              <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between text-[9px] text-slate-500">
                <div className="flex items-center gap-1">
                  <span className="flex -space-x-1">
                    <span className="w-3.5 h-3.5 rounded-full bg-indigo-500 flex items-center justify-center text-white text-[7px]">👍</span>
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500 flex items-center justify-center text-white text-[7px]">❤️</span>
                  </span>
                  <span>Você e outras 42 pessoas</span>
                </div>
                <div>
                  <span>5 comentários</span>
                </div>
              </div>

              {/* LinkedIn Action Buttons */}
              <div className="grid grid-cols-4 py-1 text-slate-600 text-[10px] text-center font-medium">
                <div className="flex flex-col items-center gap-0.5 py-1.5 hover:bg-slate-50 cursor-pointer text-indigo-600">
                  <Heart size={14} className="fill-indigo-100" />
                  <span>Gostar</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 py-1.5 hover:bg-slate-50 cursor-pointer">
                  <MessageSquare size={14} />
                  <span>Comentar</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 py-1.5 hover:bg-slate-50 cursor-pointer">
                  <Repeat2 size={14} />
                  <span>Partilhar</span>
                </div>
                <div className="flex flex-col items-center gap-0.5 py-1.5 hover:bg-slate-50 cursor-pointer">
                  <Send size={14} />
                  <span>Enviar</span>
                </div>
              </div>

            </div>
          </div>

          {/* Android Navigation Bar */}
          <div className="h-12 bg-white border-t border-slate-200 flex items-center justify-around text-slate-600 text-xs">
            <div className="flex flex-col items-center justify-center cursor-pointer text-indigo-600">
              <span className="text-lg">🏠</span>
              <span className="text-[8px] font-medium">Feed</span>
            </div>
            <div className="flex flex-col items-center justify-center cursor-pointer">
              <span className="text-lg">👥</span>
              <span className="text-[8px] font-medium">Rede</span>
            </div>
            <div className="flex flex-col items-center justify-center cursor-pointer">
              <span className="text-lg">➕</span>
              <span className="text-[8px] font-medium">Publicar</span>
            </div>
            <div className="flex flex-col items-center justify-center cursor-pointer">
              <span className="text-lg">💬</span>
              <span className="text-[8px] font-medium">Mensagens</span>
            </div>
          </div>

        </div>

        {/* Android Home Indicator Bar */}
        <div className="h-4 flex items-center justify-center">
          <div className="w-24 h-1 rounded-full bg-neutral-700"></div>
        </div>

      </div>
    </div>
  );
}
