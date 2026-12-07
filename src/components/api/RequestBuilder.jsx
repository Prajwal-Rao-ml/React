import { LoaderCircle, Play } from "lucide-react";

export default function RequestBuilder({ method, path, body, isSending, onMethodChange, onPathChange, onBodyChange, onSubmit }) {
  return (
    <section className="panel request-panel">
      <div className="panel-heading">
        <div><h2>Request builder</h2><p>Configure and send your API request</p></div>
        <span className="api-online"><i /> API ONLINE</span>
      </div>
      <form onSubmit={onSubmit}>
        <label className="api-label">REQUEST URL</label>
        <div className="request-url">
          <select aria-label="HTTP method" value={method} onChange={(event) => onMethodChange(event.target.value)} data-testid="api-method">
            <option>GET</option><option>POST</option><option>DELETE</option>
          </select>
          <input aria-label="Request URL" value={path} onChange={(event) => onPathChange(event.target.value)} data-testid="api-url" />
          <button type="submit" className="primary-button send-button" disabled={isSending} data-testid="send-api-request">
            {isSending ? <LoaderCircle className="spin" size={15} /> : <Play size={13} fill="currentColor" />} Send
          </button>
        </div>
        {method !== "GET" && method !== "HEAD" && (
          <>
            <label className="api-label body-label" htmlFor="request-body">REQUEST BODY <span>JSON</span></label>
            <textarea id="request-body" className="request-body" value={body} onChange={(event) => onBodyChange(event.target.value)} spellCheck="false" data-testid="api-body" />
          </>
        )}
      </form>
    </section>
  );
}
