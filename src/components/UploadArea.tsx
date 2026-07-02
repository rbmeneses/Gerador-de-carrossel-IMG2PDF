import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { CarouselImage } from '../types';

interface UploadAreaProps {
  onImagesSelected: (newImages: CarouselImage[]) => void;
}

export default function UploadArea({ onImagesSelected }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = (files: FileList | null) => {
    if (!files) return;

    setErrorMessage(null);
    const validImageFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg') {
        validImageFiles.push(file);
      } else {
        setErrorMessage('Apenas imagens em formato PNG, JPG ou JPEG são aceitas.');
      }
    }

    if (validImageFiles.length === 0) return;

    // Load dimensions for each image file and create CarouselImage objects
    const promises = validImageFiles.map((file) => {
      return new Promise<CarouselImage>((resolve) => {
        const previewUrl = URL.createObjectURL(file);
        const img = new Image();
        
        img.onload = () => {
          resolve({
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            file,
            previewUrl,
            name: file.name,
            size: file.size,
            width: img.naturalWidth,
            height: img.naturalHeight,
          });
        };

        img.onerror = () => {
          // Fallback if image fails to load
          resolve({
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            file,
            previewUrl,
            name: file.name,
            size: file.size,
            width: 800,
            height: 800,
          });
        };

        img.src = previewUrl;
      });
    });

    Promise.all(promises).then((carouselImages) => {
      onImagesSelected(carouselImages);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
    // Reset file input so same file can be selected again
    if (e.target) {
      e.target.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        className={`w-full border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-4 ${
          isDragging 
            ? 'border-indigo-400 bg-indigo-50/50 scale-[0.99]' 
            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          accept="image/png, image/jpeg, image/jpg"
          className="hidden"
        />

        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
          isDragging ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'
        }`}>
          <Upload size={28} className={isDragging ? 'animate-bounce' : ''} />
        </div>

        <div className="space-y-1.5 max-w-sm">
          <h3 className="text-sm font-semibold text-slate-800">
            Adicionar Imagens
          </h3>
          <p className="text-xs text-slate-400">
            Arraste suas imagens ou clique para selecionar do dispositivo
          </p>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
            <ImageIcon size={12} />
            <span>Formatos: PNG, JPG ou JPEG (até 10MB)</span>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="mt-3 flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-xl border border-red-100 text-xs">
          <AlertCircle size={14} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
