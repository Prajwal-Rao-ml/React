import { ArrowUpRight } from "lucide-react";

export default function StatCard({ label, value, change, icon: Icon, tint, trend }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tint}`}><Icon size={17} strokeWidth={1.8} /></div>
      <div className="stat-copy"><span>{label}</span><strong>{value}</strong></div>
      <div className={`stat-change ${trend === "up" ? "positive" : ""}`}>
        {trend === "up" && <ArrowUpRight size={13} />}{change}
      </div>
    </article>
  );
}
