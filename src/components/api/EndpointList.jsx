import { ArrowRight } from "lucide-react";

const endpoints = [
  ["GET", "/api/health", "Health check"],
  ["GET", "/api/users", "List team members"],
  ["POST", "/api/users", "Create team member"],
  ["GET", "/api/products", "Browse products"],
  ["POST", "/api/echo", "Echo request body"],
];

export default function EndpointList({ method, path, onSelect }) {
  return (
    <div className="endpoint-list">
      {endpoints.map(([verb, endpoint, label]) => (
        <button
          key={`${verb}-${endpoint}`}
          className={`endpoint-item ${path === endpoint && method === verb ? "selected" : ""}`}
          onClick={() => onSelect(verb, endpoint)}
          data-testid={`endpoint-${verb.toLowerCase()}-${endpoint.split("/").pop()}`}
        >
          <span className={`method-tag ${verb.toLowerCase()}`}>{verb}</span>
          <span><strong>{label}</strong><small>{endpoint}</small></span>
          <ArrowRight size={14} />
        </button>
      ))}
    </div>
  );
}
