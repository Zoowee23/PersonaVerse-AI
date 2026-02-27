/**
 * Image Export Utilities
 * Client-side HTML to canvas conversion for content export
 */

export type ExportFormat = 'instagram-square' | 'quote-card' | 'carousel';

export interface ExportOptions {
  format: ExportFormat;
  content: string;
  personaName?: string;
  theme?: 'light' | 'dark';
}

/**
 * Convert HTML content to canvas and download as PNG
 */
export async function exportAsImage(options: ExportOptions): Promise<void> {
  const { format, content, personaName = 'PersonaVerse', theme = 'light' } = options;

  try {
    // Create canvas directly
    const canvas = await createImageCanvas(format, content, personaName, theme);
    
    // Download the image
    const blob = await canvasToBlob(canvas);
    downloadBlob(blob, `${format}-${Date.now()}.png`);
  } catch (error) {
    console.error('Export error:', error);
    throw new Error('Failed to export image. Please try again.');
  }
}

/**
 * Create image canvas directly using Canvas API
 */
async function createImageCanvas(
  format: ExportFormat,
  content: string,
  personaName: string,
  theme: 'light' | 'dark'
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;

  // Set dimensions based on format
  const dimensions = getFormatDimensions(format);
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;

  // Colors
  const bgColor = theme === 'dark' ? '#1f2937' : '#ffffff';
  const textColor = theme === 'dark' ? '#f3f4f6' : '#111827';
  const accentColor = '#6366f1';
  const gradientStart = '#f97316';
  const gradientEnd = '#10b981';

  // Draw background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Set text properties
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  switch (format) {
    case 'instagram-square':
      drawInstagramSquare(ctx, content, personaName, textColor, accentColor, gradientStart, gradientEnd, canvas.width, canvas.height);
      break;
    case 'quote-card':
      drawQuoteCard(ctx, content, personaName, textColor, accentColor, bgColor, theme, canvas.width, canvas.height);
      break;
    case 'carousel':
      drawCarousel(ctx, content, personaName, textColor, accentColor, canvas.width, canvas.height);
      break;
  }

  return canvas;
}

/**
 * Get dimensions for format
 */
function getFormatDimensions(format: ExportFormat): { width: number; height: number } {
  switch (format) {
    case 'instagram-square':
      return { width: 1080, height: 1080 };
    case 'quote-card':
      return { width: 1200, height: 630 };
    case 'carousel':
      return { width: 1080, height: 1080 };
    default:
      return { width: 1080, height: 1080 };
  }
}

/**
 * Draw Instagram Square format
 */
function drawInstagramSquare(
  ctx: CanvasRenderingContext2D,
  content: string,
  personaName: string,
  textColor: string,
  accentColor: string,
  gradientStart: string,
  gradientEnd: string,
  width: number,
  height: number
) {
  // Main content
  ctx.fillStyle = textColor;
  ctx.font = 'bold 48px Arial, sans-serif';
  wrapText(ctx, content.substring(0, 200), width / 2, height / 2 - 100, width - 160, 70);

  // Gradient line
  const gradient = ctx.createLinearGradient(80, height / 2 + 100, width - 80, height / 2 + 100);
  gradient.addColorStop(0, gradientStart);
  gradient.addColorStop(1, gradientEnd);
  ctx.fillStyle = gradient;
  ctx.fillRect(80, height / 2 + 100, width - 160, 4);

  // Persona name
  ctx.fillStyle = accentColor;
  ctx.font = 'bold 32px Arial, sans-serif';
  ctx.fillText(personaName, width / 2, height / 2 + 180);
}

/**
 * Draw Quote Card format
 */
function drawQuoteCard(
  ctx: CanvasRenderingContext2D,
  content: string,
  personaName: string,
  textColor: string,
  accentColor: string,
  bgColor: string,
  theme: 'light' | 'dark',
  width: number,
  height: number
) {
  // Gradient background
  const bgGradient = ctx.createLinearGradient(0, 0, width, height);
  bgGradient.addColorStop(0, bgColor);
  bgGradient.addColorStop(1, theme === 'dark' ? '#374151' : '#f3f4f6');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);

  // Quote mark
  ctx.fillStyle = accentColor;
  ctx.globalAlpha = 0.2;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('"', 60, 80);
  ctx.globalAlpha = 1;

  // Main quote
  ctx.fillStyle = textColor;
  ctx.font = 'bold 42px Arial, sans-serif';
  ctx.textAlign = 'center';
  wrapText(ctx, content.substring(0, 150), width / 2, height / 2, width - 160, 60);

  // Attribution
  ctx.fillStyle = accentColor;
  ctx.font = '28px Arial, sans-serif';
  ctx.fillText(`— ${personaName}`, width / 2, height - 100);
}

/**
 * Draw Carousel format
 */
function drawCarousel(
  ctx: CanvasRenderingContext2D,
  content: string,
  personaName: string,
  textColor: string,
  accentColor: string,
  width: number,
  height: number
) {
  const chunks = splitIntoChunks(content, 150);
  const chunk = chunks[0];

  // Main content
  ctx.fillStyle = textColor;
  ctx.font = 'bold 52px Arial, sans-serif';
  ctx.textAlign = 'left';
  wrapText(ctx, chunk, 100, 200, width - 200, 70);

  // Persona name
  ctx.fillStyle = accentColor;
  ctx.font = 'bold 28px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(personaName, 100, height - 100);

  // Slide number
  ctx.fillStyle = textColor;
  ctx.globalAlpha = 0.6;
  ctx.font = '24px Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`1/${chunks.length}`, width - 100, height - 100);
  ctx.globalAlpha = 1;
}

/**
 * Wrap text to fit within width
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  const lines: string[] = [];

  // Calculate all lines first
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && i > 0) {
      lines.push(line);
      line = words[i] + ' ';
    } else {
      line = testLine;
    }
  }
  lines.push(line);

  // Center vertically
  const totalHeight = lines.length * lineHeight;
  currentY = y - (totalHeight / 2);

  // Draw lines
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], x, currentY);
    currentY += lineHeight;
  }
}

/**
 * Convert canvas to blob
 */
function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Failed to convert canvas to blob'));
      }
    }, 'image/png');
  });
}

/**
 * Download blob as file
 */
function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Split text into chunks
 */
function splitIntoChunks(text: string, maxLength: number): string[] {
  const words = text.split(' ');
  const chunks: string[] = [];
  let currentChunk = '';

  for (const word of words) {
    if ((currentChunk + ' ' + word).length <= maxLength) {
      currentChunk += (currentChunk ? ' ' : '') + word;
    } else {
      if (currentChunk) chunks.push(currentChunk);
      currentChunk = word;
    }
  }

  if (currentChunk) chunks.push(currentChunk);
  return chunks;
}
