import { useState } from "react";
import { ArrowDown, Plus, Search, Users, X } from "lucide-react";
import Panel from "../ui/Panel.jsx";
import AddMemberDialog from "./AddMemberDialog.jsx";
import TeamTable from "./TeamTable.jsx";

const initialUsers = [
  { id: 1, name: "Avery Johnson", email: "avery@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Jordan Lee", email: "jordan@example.com", role: "Editor", status: "Active" },
  { id: 3, name: "Sam Rivera", email: "sam@example.com", role: "Viewer", status: "Pending" },
];

export default function TeamDirectory({ onNotify }) {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState(initialUsers);
  const [showAddUser, setShowAddUser] = useState(false);

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(query.toLowerCase()),
  );

  function addUser(details) {
    const user = { ...details, id: Date.now(), status: "Active" };
    setUsers((current) => [...current, user]);
    setQuery("");
    setShowAddUser(false);
    onNotify(`${user.name} was added to the team.`);
  }

  function removeUser(id) {
    const user = users.find((item) => item.id === id);
    setUsers((current) => current.filter((item) => item.id !== id));
    onNotify(`${user?.name ?? "User"} was removed.`);
  }

  return (
    <>
      <Panel className="directory-panel">
        <div className="panel-heading directory-heading">
          <div className="directory-title">
            <div className="heading-icon"><Users size={17} /></div>
            <div><h2>Team directory</h2><p>A reliable target for search, forms, and table automation</p></div>
          </div>
          <div className="directory-actions">
            <label className="search-field">
              <Search size={15} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search members..." aria-label="Search members" data-testid="user-search" />
              {query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={13} /></button>}
            </label>
            <button className="secondary-button" onClick={() => setShowAddUser(true)} data-testid="open-add-user"><Plus size={15} /> Add member</button>
          </div>
        </div>
        <TeamTable users={filteredUsers} query={query} onRemove={removeUser} />
        <div className="table-footer">
          <span>Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong> members</span>
          <button onClick={() => setQuery("")}>Reset filters <ArrowDown size={13} /></button>
        </div>
      </Panel>
      {showAddUser && <AddMemberDialog onClose={() => setShowAddUser(false)} onSubmit={addUser} />}
    </>
  );
}
