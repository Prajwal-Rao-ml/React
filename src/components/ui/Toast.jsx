import { Check, X } from "lucide-react";

export default function Toast({ message, onDismiss }) {
  return (
    <div role="status" className="toast">
      <Check size={15} />{message}
      <button onClick={onDismiss} aria-label="Dismiss notification"><X size={14} /></button>
    </div>
  );
}
