import { useState } from "react";
import { ArrowRight, Users } from "lucide-react";
import Modal from "../ui/Modal.jsx";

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
    <Modal open title="Add a team member" description="Fill in the details to add someone new." icon={Users} onClose={onClose}>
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
    </Modal>
  );
}
