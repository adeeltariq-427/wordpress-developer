import {useEffect} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {FileText, Mail, MessageCircle, X} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {buildWhatsappUrl} from '../utils/portfolioHelpers';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({open, onClose}: CvModalProps) {
  const {personal, cv} = portfolioConfig;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const whatsappUrl = buildWhatsappUrl(
    personal.whatsappNumber,
    cv.whatsappRequestMessage,
  );
  const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent('CV Request — Adeel Tarique')}&body=${encodeURIComponent('Hello Adeel,\n\nI visited your portfolio and would like to request your latest CV in PDF format.')}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 10}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-ink)]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-solid)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="cv-modal-title"
              className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              CV available on request
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              The downloadable PDF file has not been attached yet. You can request {personal.fullName}&apos;s latest CV directly via WhatsApp or email.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-solid)] px-4 text-sm font-semibold text-[var(--accent-on-solid)] transition-colors hover:bg-[var(--accent-solid-hover)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request CV on WhatsApp
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Request CV via Email
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
