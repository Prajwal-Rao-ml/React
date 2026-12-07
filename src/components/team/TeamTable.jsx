import { Trash2 } from "lucide-react";
import Avatar from "./Avatar.jsx";

export default function TeamTable({ users, query, onRemove }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>NAME</th><th>ROLE</th><th>STATUS</th><th>USER ID</th><th><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} data-testid={`user-row-${user.id}`}>
              <td><div className="user-cell"><Avatar name={user.name} /><span><strong>{user.name}</strong><small>{user.email}</small></span></div></td>
              <td><span className={`role-pill ${user.role.toLowerCase()}`}>{user.role}</span></td>
              <td><span className={`user-status ${user.status.toLowerCase()}`}><i />{user.status}</span></td>
              <td className="id-cell">USR-{String(user.id).padStart(4, "0")}</td>
              <td><button className="row-action" aria-label={`Remove ${user.name}`} onClick={() => onRemove(user.id)} data-testid={`remove-user-${user.id}`}><Trash2 size={15} /></button></td>
            </tr>
          ))}
          {users.length === 0 && <tr><td className="empty-row" colSpan="5">No team members match “{query}”. Try another search.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
