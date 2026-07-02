export interface CarouselImage {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  size: number;
  width: number;
  height: number;
}

export type PageFormat = 'original' | 'square' | 'portrait-linkedin';

export interface PdfConfig {
  format: PageFormat;
  quality: number; // 0.1 to 1.0
  addPageNumbers: boolean;
  compression: boolean;
}

export interface ProcessingStatus {
  active: boolean;
  currentStep: string;
  progress: number; // 0 to 100
  total: number;
  current: number;
}
