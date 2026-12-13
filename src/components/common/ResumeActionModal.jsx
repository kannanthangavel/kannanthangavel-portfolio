import { Link } from 'react-router-dom'
import { FileText, X, Printer } from 'lucide-react'
import { SITE_META } from '../../data/navigation'

export function ResumeIntegrationModal({ open, onClose }) {
  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#141716] border border-[#42433D] p-6 text-[#FFFCE1] shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0AE448]/15 border border-[#0AE448]/40 flex items-center justify-center text-[#0AE448]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 id="resume-modal-title" className="font-display text-lg font-semibold">
                Resume PDF Integration Ready
              </h3>
              <p className="text-xs text-[#BBBAA6]">Official PDF file not yet supplied</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-1.5 text-[#BBBAA6] hover:text-[#FFFCE1] hover:bg-white/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#BBBAA6] leading-relaxed">
          To enable one-click PDF download without simulating a placeholder file, place your
          approved PDF at{' '}
          <code className="text-[#0AE448] bg-black/40 px-1.5 py-0.5 rounded text-xs">
            public{SITE_META.resumePdfPath}
          </code>
          .
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onClose()
              window.print()
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#42433D] px-4 py-2 text-xs font-medium text-[#FFFCE1] hover:border-[#00BAE2]"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Page
          </button>
          <Link
            to="/resume"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-[#0AE448] px-5 py-2 text-xs font-semibold text-[#0E100F] hover:brightness-105"
          >
            View Resume Page
          </Link>
        </div>
      </div>
    </div>
  )
}
