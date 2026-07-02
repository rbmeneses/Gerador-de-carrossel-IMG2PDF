import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { CarouselImage } from '../types';

interface ImageListProps {
  images: CarouselImage[];
  onRemove: (id: string) => void;
  onMoveUp: (index: number) => void; // move left/up in list
  onMoveDown: (index: number) => void; // move right/down in list
}

export default function ImageList({ 
  images, 
  onRemove, 
  onMoveUp, 
  onMoveDown 
}: ImageListProps) {
  
  // Format file size
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  if (images.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Layers size={16} className="text-indigo-600" />
          Imagens Selecionadas ({images.length})
        </h4>
        <span className="text-xs text-slate-500">
          Ajuste a ordem usando as setas
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <AnimatePresence>
          {images.map((img, index) => {
            const isFirst = index === 0;
            const isLast = index === images.length - 1;

            return (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Page Badge */}
                <div className="absolute top-3 left-3 bg-slate-900 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full z-10">
                  {index + 1}
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onRemove(img.id)}
                  className="absolute top-2 right-2 z-10 w-7 h-7 bg-white/90 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-full flex items-center justify-center shadow-xs transition-colors backdrop-blur-xs"
                  title="Remover imagem"
                >
                  <Trash2 size={14} />
                </button>

                {/* Thumbnail Image Container */}
                <div className="aspect-square bg-slate-50 flex items-center justify-center overflow-hidden border-b border-slate-100 relative">
                  <img
                    src={img.previewUrl}
                    alt={img.name}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Aspect ratio label on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] pointer-events-none">
                    <span>{img.width} × {img.height} px</span>
                  </div>
                </div>

                {/* Footer and Reordering Controls */}
                <div className="p-2.5 flex flex-col justify-between flex-1 gap-1.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate" title={img.name}>
                      {img.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {formatSize(img.size)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-slate-100 mt-auto">
                    {/* Move Left */}
                    <button
                      onClick={() => onMoveUp(index)}
                      disabled={isFirst}
                      className={`flex-1 h-7 rounded-lg border flex items-center justify-center transition-colors ${
                        isFirst
                          ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 active:bg-slate-100'
                      }`}
                      title="Mover para trás"
                    >
                      <ArrowLeft size={14} />
                    </button>

                    {/* Move Right */}
                    <button
                      onClick={() => onMoveDown(index)}
                      disabled={isLast}
                      className={`flex-1 h-7 rounded-lg border flex items-center justify-center transition-colors ${
                        isLast
                          ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 active:bg-slate-100'
                      }`}
                      title="Mover para frente"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
