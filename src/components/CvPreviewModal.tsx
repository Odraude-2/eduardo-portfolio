import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Printer, X, FileText } from 'lucide-react';
import { PrintableCV } from './PrintableCV';
import type { Lang } from '../data/site';

interface CvPreviewModalProps {
  open: boolean;
  lang: Lang;
  onToggleLang: () => void;
  onClose: () => void;
}

/**
 * Interactive A4 Print Preview Modal with spring entrance & full-height paper container.
 */
export const CvPreviewModal: React.FC<CvPreviewModalProps> = ({
  open,
  lang,
  onToggleLang,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="cv-preview-modal fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto px-4 py-6 sm:py-8"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'CV Print Preview (A4)' : 'Vista previa de CV (A4)'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0"
            onClick={onClose}
            style={{
              backgroundColor: 'rgba(14, 17, 24, 0.56)',
              backdropFilter: 'blur(4px)',
            }}
          />

          {/* Action Bar above the A4 Sheet */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className="relative z-10 shrink-0 w-full max-w-[794px] mb-4 rounded-2xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              borderColor: 'var(--border-strong)',
              boxShadow: '0 12px 32px rgba(14, 17, 24, 0.18)',
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-focus)' }} />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm leading-tight" style={{ color: 'var(--ink-primary)' }}>
                  {lang === 'en' ? 'CV Preview · A4 Print Ready' : 'Vista Previa CV · Formato A4'}
                </div>
                <div className="font-mono-tech text-[11px] leading-tight mt-0.5" style={{ color: 'var(--ink-subtle)' }}>
                  {lang === 'en'
                    ? 'Public edition (private ID/phone omitted) · Save as PDF'
                    : 'Edición pública (sin CI/teléfono privado) · Guardar como PDF'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="btn-tactile px-3 py-2 rounded-full border font-mono-tech text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              >
                {lang === 'en' ? 'EN → ES' : 'ES → EN'}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary-ink)',
                }}
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Print / Save PDF' : 'Imprimir / Guardar PDF'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close preview' : 'Cerrar vista previa'}
                className="btn-tactile p-2 rounded-full border cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Exact A4 Paper Sheet Preview (794px width = 210mm @ 96dpi) */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32, delay: 0.04 }}
            className="relative z-10 shrink-0 w-full max-w-[794px] h-fit rounded-xl bg-white shadow-2xl border border-black/10 p-8 sm:p-11 mb-6"
          >
            <PrintableCV lang={lang} previewMode />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
