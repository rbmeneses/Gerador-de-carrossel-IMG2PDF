import React from 'react';
import { motion } from 'motion/react';
import { Loader2, FileText, CheckCircle } from 'lucide-react';
import { ProcessingStatus } from '../types';

interface ProcessingOverlayProps {
  status: ProcessingStatus;
}

export default function ProcessingOverlay({ status }: ProcessingOverlayProps) {
  if (!status.active) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col items-center text-center space-y-4"
      >
        {/* Animated Circular Progress Frame */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          {/* Animated Spinner Icon */}
          <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="absolute inset-0 border-4 border-t-indigo-600 border-r-transparent border-b-transparent border-l-transparent rounded-full"
          ></motion.div>
          
          <FileText size={24} className="text-indigo-600 animate-pulse" />
        </div>

        {/* Status Text & Progress Info */}
        <div className="space-y-1 w-full">
          <h3 className="text-sm font-bold text-slate-800">
            {status.progress === 100 ? 'Finalizando...' : 'Gerando Carrossel PDF'}
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            {status.currentStep}
          </p>
        </div>

        {/* Horizontal Progress Bar */}
        <div className="w-full space-y-1 pt-1">
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${status.progress}%` }}
              transition={{ duration: 0.1 }}
              className="h-full bg-indigo-600 rounded-full"
            />
          </div>
          <div className="flex justify-between text-[10px] font-semibold text-slate-400">
            <span>Processando</span>
            <span>{status.progress}%</span>
          </div>
        </div>

        {/* Detail text */}
        <p className="text-[10px] text-slate-400 leading-normal max-w-[240px]">
          Convertendo e otimizando imagens de forma 100% segura diretamente no seu navegador.
        </p>
      </motion.div>
    </div>
  );
}
