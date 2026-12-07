import { useState } from "react";
import { ArrowRight, Users, X } from "lucide-react";

const emptyForm = { name: "", email: "", role: "Viewer" };

export default function AddMemberDialog({ onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submitForm(event) {
    event.preventDefault();
    onSubmit({ ...form, name: form.name.trim(), email: form.email.trim() });
    setForm(emptyForm);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <div>
            <span className="modal-icon"><Users size={18} /></span>
            <div><h2 id="modal-title">Add a team member</h2><p>Fill in the details to add someone new.</p></div>
          </div>
          <button onClick={onClose} className="icon-button" aria-label="Close dialog"><X size={17} /></button>
        </div>
        <form onSubmit={submitForm} data-testid="add-user-form">
          <label className="form-label">Full name
            <input name="name" value={form.name} onChange={updateField} required placeholder="e.g. Taylor Kim" autoFocus data-testid="new-user-name" />
          </label>
          <label className="form-label">Email address
            <input name="email" value={form.email} onChange={updateField} type="email" required placeholder="taylor@example.com" data-testid="new-user-email" />
          </label>
          <label className="form-label">Role
            <select name="role" value={form.role} onChange={updateField} data-testid="new-user-role">
              <option>Viewer</option><option>Editor</option><option>Admin</option>
            </select>
          </label>
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-button" data-testid="submit-user">Add member <ArrowRight size={14} /></button>
          </div>
        </form>
      </section>
    </div>
  );
}
