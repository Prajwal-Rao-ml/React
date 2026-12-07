import { useState } from "react";
import { CircleHelp, Code2 } from "lucide-react";
import Panel from "../ui/Panel.jsx";
import ApiResponse from "./ApiResponse.jsx";
import EndpointList from "./EndpointList.jsx";
import RequestBuilder from "./RequestBuilder.jsx";

const defaultBody = '{\n  "name": "Taylor Kim",\n  "email": "taylor@example.com",\n  "role": "Editor"\n}';

export default function ApiExplorer() {
  const [method, setMethod] = useState("GET");
  const [path, setPath] = useState("/api/health");
  const [body, setBody] = useState(defaultBody);
  const [response, setResponse] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [requestError, setRequestError] = useState("");

  async function sendRequest(event) {
    event.preventDefault();
    setIsSending(true);
    setRequestError("");
    setResponse(null);
    try {
      const options = { method, headers: { "Content-Type": "application/json" } };
      if (method !== "GET" && method !== "HEAD") options.body = body;
      const result = await fetch(path, options);
      const responseBody = await result.json();
      setResponse({ status: result.status, ok: result.ok, body: responseBody });
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "Request failed.");
    } finally {
      setIsSending(false);
    }
  }

  function chooseEndpoint(nextMethod, nextPath) {
    setMethod(nextMethod);
    setPath(nextPath);
    if (nextPath === "/api/users" && nextMethod === "POST") setBody(defaultBody);
    else if (nextPath === "/api/echo") setBody('{\n  "message": "Hello from Orbit QA"\n}');
  }

  return (
    <div className="api-page-grid">
      <Panel className="endpoint-panel">
        <div className="panel-heading"><div><h2>Endpoints</h2><p>Choose a request to get started</p></div><span className="endpoint-count">5 routes</span></div>
        <div className="endpoint-group-label">PRACTICE API</div>
        <EndpointList method={method} path={path} onSelect={chooseEndpoint} />
        <div className="api-tip"><CircleHelp size={15} /><span>Requests go to your local Express server on port <b>3001</b>.</span></div>
      </Panel>
      <div className="api-workspace">
        <RequestBuilder
          method={method}
          path={path}
          body={body}
          isSending={isSending}
          onMethodChange={setMethod}
          onPathChange={setPath}
          onBodyChange={setBody}
          onSubmit={sendRequest}
        />
        <ApiResponse response={response} requestError={requestError} />
      </div>
      <section className="api-footnote"><Code2 size={15} /><span>Tip: write API checks in Python with <b>requests</b>, then use Selenium for browser-based flows.</span></section>
    </div>
  );
}
