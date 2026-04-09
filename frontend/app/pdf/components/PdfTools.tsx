'use client';

import { useState } from 'react';
import { BorderStyle, Document, HeadingLevel, PageBreak, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from 'docx';
import { PDFDocument } from 'pdf-lib';

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function apiUrl(path: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api';
  return `${baseUrl.replace(/\/$/, '')}${path}`;
}

function filenameFromDisposition(disposition: string | null, fallback: string) {
  const match = disposition?.match(/filename="?([^"]+)"?/i);
  return match?.[1] ?? fallback;
}

function parseRanges(input: string, pageCount: number) {
  const pages = new Set<number>();
  input.split(',').forEach((part) => {
    const trimmed = part.trim();
    if (!trimmed) return;
    const [startText, endText] = trimmed.split('-');
    const start = Number(startText);
    const end = Number(endText ?? startText);
    if (!Number.isInteger(start) || !Number.isInteger(end)) return;
    const from = Math.max(1, Math.min(start, end));
    const to = Math.min(pageCount, Math.max(start, end));
    for (let page = from; page <= to; page += 1) pages.add(page - 1);
  });
  return Array.from(pages).sort((a, b) => a - b);
}

function PdfButton({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-lg bg-cyan-600 px-5 py-3 font-bold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      {children}
    </button>
  );
}

function FileInput({ accept, multiple, onChange }: { accept: string; multiple?: boolean; onChange: (files: File[]) => void }) {
  return (
    <input
      type="file"
      accept={accept}
      multiple={multiple}
      onChange={(event) => onChange(Array.from(event.target.files ?? []))}
      className="w-full rounded-lg border border-slate-300 p-3 text-sm"
    />
  );
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function moveItem<T>(items: T[], index: number, direction: -1 | 1) {
  const next = [...items];
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= next.length) return next;
  [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
  return next;
}

function safeFileName(name: string, fallback: string) {
  return name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-').replace(/^-|-$/g, '') || fallback;
}

interface PdfFileItem {
  id: string;
  file: File;
  pages: number;
}

async function buildPdfItems(files: File[]) {
  const items: PdfFileItem[] = [];

  for (const file of files) {
    try {
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      items.push({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        pages: pdf.getPageCount(),
      });
    } catch {
      // Invalid PDFs are skipped; the visible status message explains the result.
    }
  }

  return items;
}

function FileList({
  items,
  onMove,
  onRemove,
}: {
  items: PdfFileItem[];
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (id: string) => void;
}) {
  if (!items.length) return null;

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.id} className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-slate-900">{item.file.name}</p>
            <p className="mt-1 text-sm text-slate-500">{item.pages} page(s) · {formatBytes(item.file.size)}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => onMove(index, -1)} disabled={index === 0} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">Up</button>
            <button type="button" onClick={() => onMove(index, 1)} disabled={index === items.length - 1} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">Down</button>
            <button type="button" onClick={() => onRemove(item.id)} className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700">Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function extractTextItem(item: unknown) {
  if (!item || typeof item !== 'object' || !('str' in item)) return null;
  const textItem = item as { fontName?: string; height?: number; str: string; transform?: number[]; width?: number };
  const text = textItem.str.trim();
  if (!text) return null;
  const fontSize = Math.max(8, Math.min(28, Math.round(Math.abs(textItem.transform?.[3] ?? textItem.height ?? 11))));
  return {
    fontName: textItem.fontName ?? '',
    fontSize,
    text,
    x: textItem.transform?.[4] ?? 0,
    y: textItem.transform?.[5] ?? 0,
    width: textItem.width ?? text.length,
  };
}

function pointsToTwips(points: number) {
  return Math.max(0, Math.round(points * 20));
}

interface PdfLine {
  y: number;
  items: NonNullable<ReturnType<typeof extractTextItem>>[];
}

function getLineColumns(line: PdfLine) {
  return line.items
    .filter((item) => item.text.length > 0)
    .map((item) => Math.round(item.x / 12) * 12);
}

function looksLikeTableRow(line: PdfLine) {
  const columns = getLineColumns(line);
  if (columns.length < 2) return false;
  const spread = columns[columns.length - 1] - columns[0];
  return spread > 120;
}

function columnsMatch(first: number[], second: number[]) {
  if (first.length < 2 || second.length < 2) return false;
  const matches = first.filter((column) => second.some((candidate) => Math.abs(candidate - column) <= 28));
  return matches.length >= Math.min(first.length, second.length, 3);
}

function flushTableBlock(block: PdfLine[], output: Array<Paragraph | Table>) {
  if (block.length < 2) {
    block.forEach((line) => output.push(lineToParagraph(line, 0, 0, 1)));
    return;
  }

  const allColumns = Array.from(new Set(block.flatMap(getLineColumns))).sort((first, second) => first - second);
  const mergedColumns = allColumns.reduce<number[]>((columns, column) => {
    const previous = columns[columns.length - 1];
    if (previous === undefined || Math.abs(column - previous) > 28) {
      columns.push(column);
    }
    return columns;
  }, []);

  if (mergedColumns.length < 2) {
    block.forEach((line) => output.push(lineToParagraph(line, 0, 0, 1)));
    return;
  }

  output.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: block.map((line) => {
        const cells = mergedColumns.map((column, index) => {
          const nextColumn = mergedColumns[index + 1] ?? Number.POSITIVE_INFINITY;
          const text = line.items
            .filter((item) => item.x >= column - 28 && item.x < nextColumn - 28)
            .sort((first, second) => first.x - second.x)
            .map((item) => item.text)
            .join(' ')
            .trim();

          return new TableCell({
            children: [new Paragraph({ children: [new TextRun(text)] })],
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
          });
        });

        return new TableRow({ children: cells });
      }),
      borders: {
        top: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
        bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
        left: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
        right: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
        insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
        insideVertical: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
      },
    }),
  );
}

function lineToParagraph(line: PdfLine, previousY: number, pageHeight: number, contentScale: number) {
  const sortedItems = line.items.sort((first, second) => first.x - second.x);
  const firstItem = sortedItems[0];
  const lineFontSize = Math.round(sortedItems.reduce((total, item) => total + item.fontSize, 0) / sortedItems.length);
  const isBold = sortedItems.some((item) => /bold|black|heavy/i.test(item.fontName));
  const isHeading = lineFontSize >= 16 && sortedItems.length <= 8;
  const verticalGap = Math.max(0, (previousY || pageHeight) - line.y - lineFontSize);

  let previousRight = firstItem.x;
  const children = sortedItems.map((item, index) => {
    const gap = item.x - previousRight;
    previousRight = item.x + item.width;
    const prefix = index === 0 ? '' : gap > lineFontSize * 1.4 ? '  ' : ' ';
    return new TextRun({
      text: `${prefix}${item.text}`,
      bold: isBold || /bold|black|heavy/i.test(item.fontName),
      size: Math.max(16, Math.min(56, item.fontSize * 2)),
    });
  });

  return new Paragraph({
    children,
    heading: isHeading ? HeadingLevel.HEADING_2 : undefined,
    indent: { left: pointsToTwips(firstItem.x * contentScale) },
    spacing: {
      before: pointsToTwips(Math.min(18, verticalGap * contentScale * 0.5)),
      after: lineFontSize >= 14 ? 90 : 40,
    },
  });
}

function contentToParagraphs(items: unknown[], pageWidth: number, pageHeight: number, addPageBreak: boolean) {
  const positionedItems = items.map(extractTextItem).filter((item): item is NonNullable<ReturnType<typeof extractTextItem>> => Boolean(item));
  const lines = new Map<number, typeof positionedItems>();

  positionedItems.forEach((item) => {
    const y = Math.round(item.y / 2) * 2;
    const line = lines.get(y) ?? [];
    line.push(item);
    lines.set(y, line);
  });

  const contentScale = 8.5 * 72 / Math.max(pageWidth, 1);
  const sortedLines: PdfLine[] = Array.from(lines.entries())
    .sort(([firstY], [secondY]) => secondY - firstY)
    .map(([lineY, lineItems]) => ({
      y: lineY,
      items: lineItems.sort((first, second) => first.x - second.x),
    }));

  const paragraphs: Array<Paragraph | Table> = [];
  let previousY = pageHeight;
  let tableBlock: PdfLine[] = [];

  sortedLines.forEach((line) => {
    const currentColumns = getLineColumns(line);
    const previousColumns = tableBlock.length ? getLineColumns(tableBlock[tableBlock.length - 1]) : [];
    const shouldJoinTable = looksLikeTableRow(line) && (!tableBlock.length || columnsMatch(previousColumns, currentColumns));

    if (shouldJoinTable) {
      tableBlock.push(line);
      previousY = line.y;
      return;
    }

    flushTableBlock(tableBlock, paragraphs);
    tableBlock = [];
    paragraphs.push(lineToParagraph(line, previousY, pageHeight, contentScale));
    previousY = line.y;
  });

  flushTableBlock(tableBlock, paragraphs);

  if (addPageBreak && paragraphs.length) {
    paragraphs.push(new Paragraph({ children: [new PageBreak()] }));
  }

  return paragraphs;
}

export function MergePdfTool() {
  const [items, setItems] = useState<PdfFileItem[]>([]);
  const [status, setStatus] = useState('Upload two or more PDF files.');

  async function addFiles(files: File[]) {
    setStatus('Reading selected PDFs...');
    const nextItems = await buildPdfItems(files);
    setItems((current) => [...current, ...nextItems]);
    setStatus(nextItems.length ? `Added ${nextItems.length} PDF file(s). Drag with Up/Down to set merge order.` : 'No valid PDF files were added.');
  }

  async function merge() {
    if (items.length < 2) {
      setStatus('Please select at least two PDFs.');
      return;
    }
    setStatus('Merging PDFs...');
    const output = await PDFDocument.create();
    for (const item of items) {
      const source = await PDFDocument.load(await item.file.arrayBuffer());
      const copiedPages = await output.copyPages(source, source.getPageIndices());
      copiedPages.forEach((page) => output.addPage(page));
    }
    const bytes = await output.save();
    downloadBlob(new Blob([bytes], { type: 'application/pdf' }), 'merged.pdf');
    setStatus(`Merged ${items.length} file(s) with ${items.reduce((total, item) => total + item.pages, 0)} total page(s).`);
  }

  return (
    <div className="space-y-5">
      <FileInput accept="application/pdf" multiple onChange={addFiles} />
      <FileList
        items={items}
        onMove={(index, direction) => setItems((current) => moveItem(current, index, direction))}
        onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
      />
      <div className="flex flex-wrap gap-3">
        <PdfButton onClick={merge} disabled={items.length < 2}>Merge PDFs</PdfButton>
        <button type="button" onClick={() => setItems([])} disabled={!items.length} className="rounded-lg border border-slate-300 px-5 py-3 font-bold text-slate-700 disabled:opacity-40">Clear</button>
      </div>
      <p className="text-sm text-slate-600">{status}</p>
    </div>
  );
}

export function SplitPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [mode, setMode] = useState<'range' | 'every'>('range');
  const [range, setRange] = useState('1');
  const [status, setStatus] = useState('Enter pages like 1-3,5.');

  async function selectFile(files: File[]) {
    const selected = files[0] ?? null;
    setFile(selected);
    setPageCount(0);
    if (!selected) return;

    try {
      const pdf = await PDFDocument.load(await selected.arrayBuffer());
      setPageCount(pdf.getPageCount());
      setStatus(`Loaded ${selected.name} with ${pdf.getPageCount()} page(s).`);
    } catch {
      setFile(null);
      setStatus('This file is not a valid PDF.');
    }
  }

  async function split() {
    if (!file) {
      setStatus('Please select a PDF.');
      return;
    }
    setStatus('Extracting pages...');
    const source = await PDFDocument.load(await file.arrayBuffer());
    const pageIndices = mode === 'every' ? source.getPageIndices() : parseRanges(range, source.getPageCount());
    if (!pageIndices.length) {
      setStatus('No valid pages found for that range.');
      return;
    }

    if (mode === 'every') {
      for (const pageIndex of pageIndices) {
        const output = await PDFDocument.create();
        const [copiedPage] = await output.copyPages(source, [pageIndex]);
        output.addPage(copiedPage);
        const bytes = await output.save();
        downloadBlob(new Blob([bytes], { type: 'application/pdf' }), `${safeFileName(file.name, 'split')}-page-${pageIndex + 1}.pdf`);
      }
      setStatus(`Downloaded ${pageIndices.length} separate page file(s).`);
      return;
    }

    const output = await PDFDocument.create();
    const copiedPages = await output.copyPages(source, pageIndices);
    copiedPages.forEach((page) => output.addPage(page));
    const bytes = await output.save();
    downloadBlob(new Blob([bytes], { type: 'application/pdf' }), `${safeFileName(file.name, 'split')}-pages.pdf`);
    setStatus(`Extracted ${pageIndices.length} page(s).`);
  }

  return (
    <div className="space-y-5">
      <FileInput accept="application/pdf" onChange={selectFile} />
      {file ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          <span className="font-semibold text-slate-900">{file.name}</span> · {pageCount} page(s) · {formatBytes(file.size)}
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Split mode
          <select value={mode} onChange={(event) => setMode(event.target.value as typeof mode)} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900">
            <option value="range">Extract selected pages</option>
            <option value="every">Split every page</option>
          </select>
        </label>
        {mode === 'range' ? (
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Page range
            <input value={range} onChange={(event) => setRange(event.target.value)} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900" placeholder="1-3,5" />
          </label>
        ) : null}
      </div>
      <PdfButton onClick={split} disabled={!file}>Extract Pages</PdfButton>
      <p className="text-sm text-slate-600">{status}</p>
    </div>
  );
}

export function JpgToPdfTool() {
  const [images, setImages] = useState<Array<{ id: string; file: File; url: string; width: number; height: number }>>([]);
  const [pageSize, setPageSize] = useState<'auto' | 'a4' | 'letter'>('a4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [margin, setMargin] = useState(24);
  const [fit, setFit] = useState<'contain' | 'cover' | 'stretch'>('contain');
  const [status, setStatus] = useState('Upload JPG or PNG images.');

  async function imageDimensions(file: File) {
    const url = URL.createObjectURL(file);
    try {
      const dimensions = await new Promise<{ width: number; height: number }>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = reject;
        image.src = url;
      });
      return { url, ...dimensions };
    } catch {
      URL.revokeObjectURL(url);
      return null;
    }
  }

  async function addImages(files: File[]) {
    setStatus('Reading images...');
    const loaded = await Promise.all(files.map(async (file) => {
      const dimensions = await imageDimensions(file);
      if (!dimensions) return null;
      return {
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()}`,
        file,
        ...dimensions,
      };
    }));
    const validImages = loaded.filter((item): item is NonNullable<typeof item> => Boolean(item));
    setImages((current) => [...current, ...validImages]);
    setStatus(validImages.length ? `Added ${validImages.length} image(s). Reorder them before converting.` : 'No valid images were added.');
  }

  function removeImage(id: string) {
    setImages((current) => {
      const target = current.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return current.filter((item) => item.id !== id);
    });
  }

  function pageDimensions(image: { width: number; height: number }) {
    if (pageSize === 'auto') return [image.width, image.height] as [number, number];
    const base = pageSize === 'letter' ? [612, 792] : [595.28, 841.89];
    return orientation === 'landscape' ? [base[1], base[0]] as [number, number] : base as [number, number];
  }

  async function convert() {
    if (!images.length) {
      setStatus('Please select image files.');
      return;
    }
    setStatus('Creating PDF...');
    const pdf = await PDFDocument.create();
    for (const item of images) {
      const bytes = await item.file.arrayBuffer();
      const embeddedImage = item.file.type === 'image/png' ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
      const [width, height] = pageDimensions(item);
      const page = pdf.addPage([width, height]);
      const contentWidth = Math.max(1, width - margin * 2);
      const contentHeight = Math.max(1, height - margin * 2);
      const containScale = Math.min(contentWidth / embeddedImage.width, contentHeight / embeddedImage.height);
      const coverScale = Math.max(contentWidth / embeddedImage.width, contentHeight / embeddedImage.height);
      const drawWidth = fit === 'stretch' ? contentWidth : embeddedImage.width * (fit === 'cover' ? coverScale : containScale);
      const drawHeight = fit === 'stretch' ? contentHeight : embeddedImage.height * (fit === 'cover' ? coverScale : containScale);
      page.drawImage(embeddedImage, {
        x: margin + (contentWidth - drawWidth) / 2,
        y: margin + (contentHeight - drawHeight) / 2,
        width: drawWidth,
        height: drawHeight,
      });
    }
    const output = await pdf.save();
    downloadBlob(new Blob([output], { type: 'application/pdf' }), 'images.pdf');
    setStatus(`Converted ${images.length} image(s) to PDF.`);
  }

  return (
    <div className="space-y-5">
      <FileInput accept="image/jpeg,image/png" multiple onChange={addImages} />
      <div className="grid gap-4 sm:grid-cols-4">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Page size
          <select value={pageSize} onChange={(event) => setPageSize(event.target.value as typeof pageSize)} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900">
            <option value="a4">A4</option>
            <option value="letter">Letter</option>
            <option value="auto">Same as image</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Orientation
          <select value={orientation} onChange={(event) => setOrientation(event.target.value as typeof orientation)} disabled={pageSize === 'auto'} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900 disabled:bg-slate-100">
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Margin
          <select value={margin} onChange={(event) => setMargin(Number(event.target.value))} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900">
            <option value="0">No margin</option>
            <option value="24">Small</option>
            <option value="48">Large</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Image fit
          <select value={fit} onChange={(event) => setFit(event.target.value as typeof fit)} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900">
            <option value="contain">Fit full image</option>
            <option value="cover">Fill page</option>
            <option value="stretch">Stretch</option>
          </select>
        </label>
      </div>
      {images.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {images.map((item, index) => (
            <div key={item.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <img src={item.url} alt="" className="h-36 w-full rounded-lg object-contain bg-white" />
              <p className="mt-3 truncate font-semibold text-slate-900">{item.file.name}</p>
              <p className="mt-1 text-sm text-slate-500">{item.width}x{item.height} · {formatBytes(item.file.size)}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setImages((current) => moveItem(current, index, -1))} disabled={index === 0} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">Up</button>
                <button type="button" onClick={() => setImages((current) => moveItem(current, index, 1))} disabled={index === images.length - 1} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">Down</button>
                <button type="button" onClick={() => removeImage(item.id)} className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700">Remove</button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
      <PdfButton onClick={convert} disabled={!images.length}>Convert to PDF</PdfButton>
      <p className="text-sm text-slate-600">{status}</p>
    </div>
  );
}

export function CompressPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<'screen' | 'ebook' | 'printer' | 'prepress'>('ebook');
  const [status, setStatus] = useState('Upload a PDF. Compression uses the Ghostscript backend converter only.');

  async function selectFile(files: File[]) {
    const selected = files[0] ?? null;
    setFile(selected);
    setStatus(selected ? `Ready: ${selected.name} · ${formatBytes(selected.size)}` : 'Select a PDF to compress.');
  }

  async function serverCompress() {
    if (!file) {
      setStatus('Please select a PDF.');
      return;
    }

    setStatus('Uploading to server converter...');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('quality', quality);

    const response = await fetch(apiUrl('/pdf/compress'), {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      let message = 'Server compression is not ready yet.';
      try {
        const error = await response.json();
        message = error.message ?? message;
      } catch {
        // Keep the default message when the backend returns a non-JSON error.
      }
      throw new Error(message);
    }

    const blob = await response.blob();
    const outputSize = Number(response.headers.get('X-Compressed-Size') ?? blob.size);
    const originalSize = Number(response.headers.get('X-Original-Size') ?? file.size);
    const savedBytes = Math.max(0, originalSize - outputSize);
    const percent = originalSize ? ((savedBytes / originalSize) * 100).toFixed(1) : '0.0';
    const filename = filenameFromDisposition(response.headers.get('Content-Disposition'), `${safeFileName(file.name, 'compressed')}-compressed.pdf`);

    downloadBlob(blob, filename);
    setStatus(`Server compression complete. Original: ${formatBytes(originalSize)} · Output: ${formatBytes(outputSize)} · Saved: ${formatBytes(savedBytes)} (${percent}%).`);
  }

  async function compress() {
    try {
      await serverCompress();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Server compression failed.';
      setStatus(message);
    }
  }

  return (
    <div className="space-y-5">
      <FileInput accept="application/pdf" onChange={selectFile} />
      <label className="grid gap-2 text-sm font-semibold text-slate-700 sm:max-w-sm">
        Output quality
        <select value={quality} onChange={(event) => setQuality(event.target.value as typeof quality)} className="rounded-lg border border-slate-300 p-3 font-normal text-slate-900">
          <option value="screen">Maximum compression</option>
          <option value="ebook">Balanced</option>
          <option value="printer">High quality</option>
          <option value="prepress">Maximum quality</option>
        </select>
      </label>
      <PdfButton onClick={compress} disabled={!file}>Compress PDF</PdfButton>
      <p className="text-sm text-slate-600">{status}</p>
      <p className="text-xs leading-5 text-slate-500">This tool uses Ghostscript on the backend for stronger compression. Files are processed in temporary server storage and cleaned after the response.</p>
    </div>
  );
}

export function PdfToWordTool() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState('This extracts selectable PDF text into a DOCX file.');

  async function convert() {
    if (!file) {
      setStatus('Please select a PDF.');
      return;
    }
    setStatus('Reading PDF text...');
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.js');
    pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
    const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    const paragraphs: Array<Paragraph | Table> = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      paragraphs.push(...contentToParagraphs(content.items, viewport.width, viewport.height, pageNumber < pdf.numPages));
    }

    if (!paragraphs.length) {
      setStatus('No selectable text found. Scanned PDFs need OCR before conversion.');
      return;
    }

    const doc = new Document({ sections: [{ children: paragraphs }] });
    const blob = await Packer.toBlob(doc);
    downloadBlob(blob, 'converted.docx');
    setStatus(`Converted ${pdf.numPages} page(s) to DOCX.`);
  }

  return (
    <div className="space-y-5">
      <FileInput accept="application/pdf" onChange={(selected) => setFile(selected[0] ?? null)} />
      <PdfButton onClick={convert} disabled={!file}>Convert to Word</PdfButton>
      <p className="text-sm text-slate-600">{status}</p>
    </div>
  );
}
