'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { prefix } from '@/app/prefix';

export default function ResumeOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen) dialog?.showModal();
    else dialog?.close();
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} className="resume-dialog" aria-labelledby="resume-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="resume-dialog-header"><h2 id="resume-title">Yu You Chen / Resume</h2><button className="icon-button" onClick={onClose} aria-label="Close resume"><X size={22} /></button></div>
      {isOpen && <><a className="resume-download text-link" href={`${prefix}/YuYouChenResume.pdf`} target="_blank" rel="noopener noreferrer">Open or download PDF <ArrowUpRight size={16} aria-hidden="true" /></a><iframe src={`${prefix}/YuYouChenResume.pdf`} title="Yu You Chen resume" /></>}
    </dialog>
  );
}
