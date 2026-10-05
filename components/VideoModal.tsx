"use client";

import { useEffect } from "react";

export default function VideoModal({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Film">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-body">
        <button className="modal-close" aria-label="Close video" onClick={onClose}>&times;</button>
        <video src={src} controls autoPlay playsInline />
      </div>
    </div>
  );
}
