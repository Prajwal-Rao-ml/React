const colors = ["avatar-purple", "avatar-green", "avatar-orange", "avatar-blue"];

export default function Avatar({ name }) {
  const initials = name.split(" ").map((part) => part[0]).slice(0, 2).join("");
  const color = colors[(name.charCodeAt(0) || 0) % colors.length];
  return <span className={`user-avatar ${color}`}>{initials}</span>;
}
