import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Plus, 
  CheckCircle2, 
  Trash2, 
  HelpCircle,
  Laptop,
  Phone,
  Layers,
  Settings,
  Eye,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { CarouselImage, PdfConfig, ProcessingStatus } from './types';
import PhoneSimulator from './components/PhoneSimulator';
import UploadArea from './components/UploadArea';
import ImageList from './components/ImageList';
import SettingsPanel from './components/SettingsPanel';
import ProcessingOverlay from './components/ProcessingOverlay';
import { generateCarouselPdf } from './utils/pdfGenerator';

export default function App() {
  // Core Application State
  const [images, setImages] = useState<CarouselImage[]>([]);
  const [profileName, setProfileName] = useState('Seu Nome');
  const [profileTitle, setProfileTitle] = useState('Criador de Conteúdo | LinkedIn');
  
  const [config, setConfig] = useState<PdfConfig>({
    format: 'portrait-linkedin',
    quality: 0.85,
    addPageNumbers: true,
    compression: true,
  });

  const [processingStatus, setProcessingStatus] = useState<ProcessingStatus>({
    active: false,
    currentStep: '',
    progress: 0,
    total: 0,
    current: 0,
  });

  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  
  // Mobile UI Tab ('editor' | 'preview')
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  
  // Celebration State (for success animation)
  const [showCelebration, setShowCelebration] = useState(false);
  const [balloons, setBalloons] = useState<{ id: number; left: number; color: string; size: number; delay: number }[]>([]);

  // Cleanup object URLs on unmount or when PDF changes
  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  // Handle addition of new images
  const handleImagesSelected = (newImages: CarouselImage[]) => {
    setImages((prev) => [...prev, ...newImages]);
    // Reset generated PDF since input changed
    clearGeneratedPdf();
  };

  // Remove a single image and free memory
  const handleRemoveImage = (id: string) => {
    const target = images.find(img => img.id === id);
    if (target) {
      URL.revokeObjectURL(target.previewUrl);
    }
    setImages((prev) => prev.filter((img) => img.id !== id));
    clearGeneratedPdf();
  };

  // Move image up (left in the list)
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setImages((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index - 1];
      copy[index - 1] = temp;
      return copy;
    });
    clearGeneratedPdf();
  };

  // Move image down (right in the list)
  const handleMoveDown = (index: number) => {
    if (index === images.length - 1) return;
    setImages((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index + 1];
      copy[index + 1] = temp;
      return copy;
    });
    clearGeneratedPdf();
  };

  // Clear all images
  const handleClearAll = () => {
    images.forEach(img => URL.revokeObjectURL(img.previewUrl));
    setImages([]);
    clearGeneratedPdf();
  };

  // Reset generated PDF states
  const clearGeneratedPdf = () => {
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl(null);
    }
    setPdfBlob(null);
    setShowCelebration(false);
  };

  // Triggers custom Material-styled balloons celebration
  const triggerCelebration = () => {
    setShowCelebration(true);
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    const newBalloons = Array.from({ length: 15 }).map((_, idx) => ({
      id: idx,
      left: Math.random() * 90 + 5, // Percent
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 30 + 30, // px
      delay: Math.random() * 1.5, // seconds
    }));
    setBalloons(newBalloons);

    // Auto dismiss celebration after 6 seconds
    setTimeout(() => {
      setShowCelebration(false);
    }, 6000);
  };

  // Compile the PDF using Canvas and jsPDF helper
  const handleCompilePdf = async () => {
    if (images.length === 0) return;

    try {
      clearGeneratedPdf();
      
      const blob = await generateCarouselPdf(images, config, (status) => {
        setProcessingStatus(status);
      });

      setPdfBlob(blob);
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
      
      // Celebrate!
      triggerCelebration();

      // On mobile, automatically focus on the preview tab to download or inspect
      if (window.innerWidth < 768) {
        setActiveTab('preview');
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao gerar o PDF. Por favor, tente novamente com outras imagens.');
      setProcessingStatus(prev => ({ ...prev, active: false }));
    }
  };

  // Trigger browser download
  const handleDownload = () => {
    if (!pdfUrl) return;
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `Carrossel_LinkedIn_${new Date().toISOString().slice(0,10)}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col pb-20 md:pb-0">
      
      {/* Dynamic Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <FileText size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 tracking-tight leading-tight">
                Carousel Pro
              </h1>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium">
                Gerador de PDF para LinkedIn
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              PREMIUM
            </span>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Editor / Control Board (Visible on desktop or when editor tab is active on mobile) */}
        <div className={`md:col-span-7 space-y-6 ${activeTab === 'editor' ? 'block' : 'hidden md:block'}`}>
          
          {/* Welcome Intro Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden">
            <div className="absolute right-4 top-4 text-slate-100 pointer-events-none">
              <Sparkles size={80} className="stroke-[1]" />
            </div>
            <div className="relative space-y-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wider">
                <Sparkles size={10} className="fill-indigo-500" /> Dica de Engajamento
              </span>
              <h2 className="text-sm font-bold text-slate-800">
                O LinkedIn adora documentos em PDF deslizáveis!
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
                Os famosos "carrosséis" do LinkedIn são, na verdade, arquivos PDF onde cada página representa um slide. Arraste suas imagens abaixo na ordem desejada, escolha o formato de tela (recomendamos 4:5 vertical) e gere um PDF pronto para publicar e viralizar.
              </p>
            </div>
          </div>

          {/* Upload Area Component */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Plus size={14} /> Passo 1: Upload das Imagens
              </h3>
              {images.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={12} />
                  Remover Todas
                </button>
              )}
            </div>
            <UploadArea onImagesSelected={handleImagesSelected} />
          </div>

          {/* Selected Images List Component */}
          <ImageList 
            images={images}
            onRemove={handleRemoveImage}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
          />

          {/* Settings Panel Component */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Settings size={14} /> Passo 2: Configurações de Exportação
            </h3>
            <SettingsPanel
              config={config}
              onChangeConfig={setConfig}
              profileName={profileName}
              onChangeProfileName={setProfileName}
              profileTitle={profileTitle}
              onChangeProfileTitle={setProfileTitle}
            />
          </div>

          {/* Action compiling area */}
          <div className="pt-4">
            {images.length > 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">
                      Pronto para compilar seu carrossel!
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      {images.length} slide{images.length > 1 ? 's' : ''} configurado{images.length > 1 ? 's' : ''} no formato selecionado.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleCompilePdf}
                    className="flex-1 py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <Sparkles size={16} className="fill-indigo-100" />
                    GERAR PDF CARROSSEL
                  </button>

                  {pdfUrl && (
                    <button
                      onClick={handleDownload}
                      className="py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                      <Download size={16} />
                      Baixar PDF (.pdf)
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-slate-100 border border-dashed border-slate-300 rounded-3xl p-6 text-center text-xs text-slate-500 flex flex-col items-center gap-2">
                <AlertCircle size={20} className="text-slate-400" />
                <span>Adicione imagens no Passo 1 para desbloquear a compilação do carrossel PDF.</span>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Phone Mockup Visualizer (Visible on desktop or when preview tab is active on mobile) */}
        <div className={`md:col-span-5 ${activeTab === 'preview' ? 'block' : 'hidden md:block'}`}>
          
          {/* Main simulator widget */}
          <div className="sticky top-24">
            <PhoneSimulator
              images={images}
              format={config.format}
              profileName={profileName}
              profileTitle={profileTitle}
            />

            {/* If PDF generated successfully, display a beautiful action card under the simulator */}
            {pdfUrl && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 max-w-[340px] mx-auto bg-emerald-50 border border-emerald-200 rounded-3xl p-4 shadow-sm space-y-3"
              >
                <div className="flex gap-2">
                  <span className="text-xl">🎉</span>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-800">Carrossel Compilado!</h4>
                    <p className="text-[10px] text-emerald-600">
                      O arquivo foi otimizado e está pronto para o LinkedIn.
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleDownload}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Download size={14} />
                  📥 Baixar Carrossel PDF
                </button>
              </motion.div>
            )}
          </div>

        </div>

      </main>

      {/* Processing Loader Modal */}
      <AnimatePresence>
        {processingStatus.active && (
          <ProcessingOverlay status={processingStatus} />
        )}
      </AnimatePresence>

      {/* Custom Celebration Balloons Effect Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {balloons.map((b) => (
              <motion.div
                key={b.id}
                initial={{ y: '110vh', x: 0, rotate: 0 }}
                animate={{ 
                  y: '-20vh', 
                  x: [0, (b.id % 2 === 0 ? 30 : -30), 0],
                  rotate: [0, b.id % 2 === 0 ? 15 : -15, 0]
                }}
                transition={{ 
                  duration: Math.random() * 2 + 4, 
                  delay: b.delay,
                  ease: 'easeOut'
                }}
                style={{
                  left: `${b.left}%`,
                  position: 'absolute',
                  width: `${b.size}px`,
                  height: `${b.size * 1.3}px`,
                }}
                className="flex flex-col items-center justify-start pointer-events-none"
              >
                {/* Balloon shape */}
                <div 
                  className="rounded-full relative shadow-md"
                  style={{ 
                    backgroundColor: b.color,
                    width: '100%',
                    height: '80%',
                    opacity: 0.85
                  }}
                >
                  {/* Balloon reflection */}
                  <div className="absolute top-2 left-3 w-3 h-5 bg-white/30 rounded-full"></div>
                </div>
                {/* Balloon tie */}
                <div 
                  className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent"
                  style={{ borderBottomColor: b.color }}
                ></div>
                {/* Balloon string */}
                <div className="w-0.5 h-12 bg-neutral-400/40"></div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Native-Like Android Bottom Navigation Bar (Visible ONLY on mobile displays) */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 z-40 md:hidden flex items-center justify-around px-4 shadow-lg">
        <button
          onClick={() => setActiveTab('editor')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-1 transition-colors ${
            activeTab === 'editor' ? 'text-indigo-600' : 'text-slate-400'
          }`}
        >
          <div className={`px-4 py-1 rounded-full ${activeTab === 'editor' ? 'bg-indigo-50' : ''}`}>
            <Layers size={18} className={activeTab === 'editor' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          </div>
          <span className="text-[10px] font-bold">Editor</span>
        </button>

        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 flex flex-col items-center justify-center gap-1 py-1 transition-colors ${
            activeTab === 'preview' ? 'text-indigo-600' : 'text-slate-400'
          }`}
        >
          <div className={`px-4 py-1 rounded-full ${activeTab === 'preview' ? 'bg-indigo-50' : ''}`}>
            <Eye size={18} className={activeTab === 'preview' ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
          </div>
          <span className="text-[10px] font-bold">Prévia ({images.length})</span>
        </button>
      </nav>

    </div>
  );
}
