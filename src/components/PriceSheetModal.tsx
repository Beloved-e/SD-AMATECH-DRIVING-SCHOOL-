import {useEffect} from 'react';
import {X} from 'lucide-react';
import {SCHOOL_INFO} from '../data/schoolData';

interface PriceSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export function PriceSheetModal({open, onClose}: PriceSheetModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1718]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Original printed Amatech April 2026 price list"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-hidden rounded-xl border border-[#E0D9D2] bg-[#FAF9F7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E0D9D2] px-5 py-3.5">
          <div>
            <h3 className="font-display text-xl font-bold text-[#1C1718]">
              Original Price Sheet — April 2026
            </h3>
            <p className="text-xs text-[#5C5254]">
              Printed schedule issued by S.D. Amatech Driving School
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E0D9D2] text-[#1C1718] transition-colors hover:bg-[#F2EFEA]"
            aria-label="Close price sheet viewer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[calc(90vh-72px)] overflow-y-auto bg-[#F2EFEA] p-4">
          <img
            src={SCHOOL_INFO.assets.priceSheetPhoto}
            alt="Amatech New Price List April 2026 printed sheet"
            referrerPolicy="no-referrer"
            className="mx-auto w-full rounded-md border border-[#E0D9D2] object-contain"
          />
        </div>
      </div>
    </div>
  );
}
