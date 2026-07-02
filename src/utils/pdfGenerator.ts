import { jsPDF } from 'jspdf';
import { CarouselImage, PdfConfig, ProcessingStatus } from '../types';

export async function generateCarouselPdf(
  images: CarouselImage[],
  config: PdfConfig,
  onStatusUpdate: (status: ProcessingStatus) => void
): Promise<Blob> {
  const total = images.length;
  onStatusUpdate({
    active: true,
    currentStep: 'Iniciando compilação do PDF...',
    progress: 5,
    total,
    current: 0,
  });

  // Initialize jsPDF
  // We can use 'p' (portrait) or 'l' (landscape) as base.
  // We will configure page sizes dynamically for each image.
  const pdf = new jsPDF({
    orientation: 'p',
    unit: 'px',
    hotfixes: ['px_scaling'],
  });

  // Remove the initial blank page created by default
  const hasPages = pdf.getNumberOfPages();
  let initialPageRemoved = false;

  for (let i = 0; i < total; i++) {
    const currentImg = images[i];
    const currentProgress = Math.round(5 + (i / total) * 85);
    
    onStatusUpdate({
      active: true,
      currentStep: `Processando imagem ${i + 1} de ${total}: "${currentImg.name}"`,
      progress: currentProgress,
      total,
      current: i,
    });

    // Create an image object and load it
    const imgElement = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Falha ao ler a imagem: ${currentImg.name}`));
      img.src = currentImg.previewUrl;
    });

    // Determine target canvas dimensions based on configuration
    let targetWidth = imgElement.naturalWidth;
    let targetHeight = imgElement.naturalHeight;

    if (config.format === 'square') {
      // Force 1:1. Use the maximum side as dimensions to avoid loss of quality
      const maxSide = Math.max(imgElement.naturalWidth, imgElement.naturalHeight);
      targetWidth = maxSide;
      targetHeight = maxSide;
    } else if (config.format === 'portrait-linkedin') {
      // Force 4:5 vertical ratio
      const width = imgElement.naturalWidth;
      const target4to5Height = Math.round((width * 5) / 4);
      if (imgElement.naturalHeight > target4to5Height) {
        // Height is dominant, make width match
        targetHeight = imgElement.naturalHeight;
        targetWidth = Math.round((targetHeight * 4) / 5);
      } else {
        // Width is dominant
        targetWidth = width;
        targetHeight = target4to5Height;
      }
    }

    // Create canvas to process image, remove transparency, apply white background
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Não foi possível inicializar o motor de renderização (Canvas).');
    }

    // Fill white background (handles transparent PNGs nicely)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);

    // Calculate dimensions to draw centered (contain)
    const imgRatio = imgElement.naturalWidth / imgElement.naturalHeight;
    const targetRatio = targetWidth / targetHeight;

    let drawWidth = targetWidth;
    let drawHeight = targetHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > targetRatio) {
      // Image is wider than canvas ratio
      drawWidth = targetWidth;
      drawHeight = targetWidth / imgRatio;
      offsetY = (targetHeight - drawHeight) / 2;
    } else {
      // Image is taller than canvas ratio
      drawHeight = targetHeight;
      drawWidth = targetHeight * imgRatio;
      offsetX = (targetWidth - drawWidth) / 2;
    }

    // Draw the image onto our clean white canvas
    ctx.drawImage(imgElement, offsetX, offsetY, drawWidth, drawHeight);

    // Get highly compressed JPEG data url
    const imgDataUrl = canvas.toDataURL('image/jpeg', config.quality);

    // Add page to PDF
    if (!initialPageRemoved && hasPages > 0) {
      // Re-use first page
      pdf.addPage([targetWidth, targetHeight], targetWidth > targetHeight ? 'l' : 'p');
      pdf.deletePage(1); // Delete the default blank first page
      initialPageRemoved = true;
    } else {
      pdf.addPage([targetWidth, targetHeight], targetWidth > targetHeight ? 'l' : 'p');
    }

    // Add processed image to active page
    pdf.addImage(imgDataUrl, 'JPEG', 0, 0, targetWidth, targetHeight, undefined, config.compression ? 'FAST' : 'NONE');

    // Add elegant LinkedIn-style page numbers if checked
    if (config.addPageNumbers) {
      const pageText = `${i + 1} / ${total}`;
      pdf.setFont('helvetica', 'bold');
      
      // Calculate font size relative to page height for adaptive sizing
      const relativeFontSize = Math.max(12, Math.round(targetHeight * 0.015));
      pdf.setFontSize(relativeFontSize);
      
      // Right-aligned, dark overlay with rounded background or simple clean text
      pdf.setTextColor(115, 115, 115); // Neutral grey color (#737373)
      
      // Positioned at bottom center or bottom right
      const margin = Math.round(targetHeight * 0.04);
      pdf.text(pageText, targetWidth - margin, targetHeight - margin, { align: 'right' });
    }
  }

  onStatusUpdate({
    active: true,
    currentStep: 'Otimizando metadados e salvando PDF...',
    progress: 95,
    total,
    current: total,
  });

  // Small delay for visual fluid animation
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Output as blob
  const pdfBlob = pdf.output('blob');

  onStatusUpdate({
    active: false,
    currentStep: 'Carrossel PDF pronto!',
    progress: 100,
    total,
    current: total,
  });

  return pdfBlob;
}
