import { ArrowRight } from "lucide-react";
import { mockApiEndpoints } from "../../../data/mock/seedData.js";

export default function EndpointList({ method, path, onSelect }) {
  return (
    <div className="endpoint-list">
      {mockApiEndpoints.map(([verb, endpoint, label]) => (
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
