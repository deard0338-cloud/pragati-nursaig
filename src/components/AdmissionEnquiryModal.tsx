import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

interface AdmissionEnquiryModalProps {
  open: boolean;
  course: 'ANM' | 'GNM';
  onClose: () => void;
}

export function AdmissionEnquiryModal({ open, course, onClose }: AdmissionEnquiryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quick-enquiry-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className="m-auto w-[min(95vw,44rem)] max-h-[92vh] rounded-2xl bg-white text-slate-900 p-0 border border-slate-200 shadow-2xl overflow-y-auto"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-[#233E70] text-white border-b border-slate-700/40">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F15A0A]">
            Pragati Nursing School · Institute Code 0733
          </p>
          <h1 id="quick-enquiry-modal-title" className="text-lg font-bold text-white">
            Quick Admission Enquiry ({course === 'ANM' ? 'A.N.M. — 2 Years' : 'G.N.M. — 3 Years'})
          </h1>
        </div>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close admission enquiry popup"
          className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-4 sm:p-6 bg-[#F5F8FC]">
        {open && <AdmissionForm defaultCourse={course} />}
      </div>
    </dialog>
  );
}
