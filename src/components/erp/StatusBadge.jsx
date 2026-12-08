export default function StatusBadge({ status }) {
  const tone = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`status-badge ${tone}`}><i />{status}</span>;
}
