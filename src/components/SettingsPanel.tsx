import React from 'react';
import { PageFormat, PdfConfig } from '../types';
import { Layout, Sliders, User, FileText, Check } from 'lucide-react';

interface SettingsPanelProps {
  config: PdfConfig;
  onChangeConfig: (newConfig: PdfConfig) => void;
  profileName: string;
  onChangeProfileName: (name: string) => void;
  profileTitle: string;
  onChangeProfileTitle: (title: string) => void;
}

export default function SettingsPanel({
  config,
  onChangeConfig,
  profileName,
  onChangeProfileName,
  profileTitle,
  onChangeProfileTitle
}: SettingsPanelProps) {
  
  const formats: { value: PageFormat; label: string; desc: string; icon: string }[] = [
    { 
      value: 'square', 
      label: 'Quadrado (1:1)', 
      desc: 'Padrão clássico (1080 × 1080 px). Ótimo para carrosséis.',
      icon: '⏹️' 
    },
    { 
      value: 'portrait-linkedin', 
      label: 'Vertical (4:5)', 
      desc: 'Recomendado! Ocupa o tamanho máximo no feed móvel.',
      icon: '📱' 
    },
    { 
      value: 'original', 
      label: 'Tamanho Original', 
      desc: 'Mantém as dimensões de cada imagem de forma nativa.',
      icon: '🖼️' 
    }
  ];

  const qualities = [
    { value: 0.95, label: 'Alta', desc: 'Melhor nitidez' },
    { value: 0.85, label: 'Balanceada', desc: 'Ideal para web' },
    { value: 0.70, label: 'Compacta', desc: 'Ficheiro menor' }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Layout Format Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Layout size={16} className="text-indigo-600" />
          Formato do Carrossel (Proporção)
        </h4>
        <div className="flex flex-col gap-2.5">
          {formats.map((fmt) => {
            const isSelected = config.format === fmt.value;
            return (
              <button
                key={fmt.value}
                onClick={() => onChangeConfig({ ...config, format: fmt.value })}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3 relative overflow-hidden ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/50 ring-1 ring-indigo-500'
                    : 'border-slate-200 bg-white hover:bg-slate-50/50'
                }`}
              >
                <span className="text-xl shrink-0 mt-0.5">{fmt.icon}</span>
                <div className="space-y-0.5 pr-6">
                  <p className="text-xs font-bold text-slate-800">{fmt.label}</p>
                  <p className="text-[10px] text-slate-500 leading-normal">{fmt.desc}</p>
                </div>
                {isSelected && (
                  <div className="absolute top-3.5 right-3.5 bg-indigo-600 text-white rounded-full p-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. PDF Compiler Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Sliders size={16} className="text-indigo-600" />
          Qualidade & Otimização
        </h4>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
          {/* Quality Select Chips */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Qualidade das Imagens
            </label>
            <div className="grid grid-cols-3 gap-2">
              {qualities.map((q) => {
                const isSelected = config.quality === q.value;
                return (
                  <button
                    key={q.value}
                    onClick={() => onChangeConfig({ ...config, quality: q.value })}
                    className={`py-2 px-1 rounded-xl text-xs font-semibold border transition-all text-center flex flex-col items-center justify-center ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{q.label}</span>
                    <span className="text-[9px] font-normal text-slate-400 mt-0.5">{q.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggle page numbers */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="space-y-0.5">
              <label className="text-xs font-bold text-slate-800">Numeração Automática</label>
              <p className="text-[10px] text-slate-500">Adicionar número de página discreto no rodapé</p>
            </div>
            <button
              onClick={() => onChangeConfig({ ...config, addPageNumbers: !config.addPageNumbers })}
              className={`w-11 h-6 rounded-full transition-colors relative flex items-center shrink-0 ${
                config.addPageNumbers ? 'bg-indigo-600' : 'bg-slate-200'
              }`}
            >
              <span className={`w-4 h-4 bg-white rounded-full shadow-sm absolute transition-transform ${
                config.addPageNumbers ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Simulated Profile Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <User size={16} className="text-indigo-600" />
          Perfil do LinkedIn (Prévia)
        </h4>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Seu Nome
            </label>
            <input
              type="text"
              value={profileName}
              onChange={(e) => onChangeProfileName(e.target.value)}
              placeholder="Ex: João Silva"
              maxLength={30}
              className="w-full text-xs px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Slogan / Cargo
            </label>
            <input
              type="text"
              value={profileTitle}
              onChange={(e) => onChangeProfileTitle(e.target.value)}
              placeholder="Ex: Consultor de TI | Tech Writer"
              maxLength={50}
              className="w-full text-xs px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

    </div>
  );
}
