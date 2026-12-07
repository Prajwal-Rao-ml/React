import { useEffect, useId } from "react";
import { X } from "lucide-react";

export default function Modal({ open, title, description, icon: Icon, onClose, testId, children }) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId} data-testid={testId}>
        <div className="modal-header">
          <div>
            {Icon && <span className="modal-icon"><Icon size={18} /></span>}
            <div><h2 id={titleId}>{title}</h2>{description && <p>{description}</p>}</div>
          </div>
          <button onClick={onClose} className="icon-button" aria-label="Close dialog"><X size={17} /></button>
        </div>
        {children}
      </section>
    </div>
  );
}
