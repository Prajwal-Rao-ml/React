import { Terminal } from "lucide-react";

export default function ApiResponse({ response, requestError }) {
  return (
    <section className="panel response-panel">
      <div className="panel-heading">
        <div><h2>Response</h2><p>Server response appears here</p></div>
        {response && <span className={`response-status ${response.ok ? "success" : "failure"}`}>{response.status} {response.ok ? "OK" : "ERROR"}</span>}
      </div>
      {requestError ? (
        <div className="response-error" role="alert" data-testid="api-error">{requestError}</div>
      ) : response ? (
        <pre className="response-code" data-testid="api-response">{JSON.stringify(response.body, null, 2)}</pre>
      ) : (
        <div className="response-empty">
          <span><Terminal size={19} /></span><strong>Nothing to show yet</strong><small>Send a request to inspect its response.</small>
        </div>
      )}
    </section>
  );
}
