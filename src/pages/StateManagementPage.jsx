import { useDispatch, useSelector } from "react-redux";
import { Activity, Code2, LoaderCircle, Play, Plus, ShoppingBag } from "lucide-react";
import { useAutomation } from "../context/AutomationContext.jsx";
import { addItem, clearCart, removeItem } from "../features/cart/cartSlice.js";
import PageHeading from "../components/layout/PageHeading.jsx";
import PracticeStats from "../components/overview/PracticeStats.jsx";
import Panel from "../components/ui/Panel.jsx";

export default function StateManagementPage() {
  const cartCount = useSelector((state) => state.cart.count);
  const dispatch = useDispatch();
  const { runs, lastRun, isRunning, runDemo } = useAutomation();

  return (
    <>
      <PageHeading title="State management" description="See shared Redux and Context state update in real time." />
      <PracticeStats />
      <section className="state-practice-grid">
        <Panel className="state-practice-card">
          <div className="panel-heading"><div><h2>Redux cart controls</h2><p>Global state shared across the app</p></div><span className="state-chip">REDUX</span></div>
          <div className="redux-demo"><span className="redux-bag"><ShoppingBag size={21} /></span><div><small>Items in cart</small><strong data-testid="state-cart-count">{cartCount}</strong></div></div>
          <div className="state-actions">
            <button className="secondary-button" onClick={() => dispatch(removeItem())}>Remove item</button>
            <button className="primary-button" onClick={() => dispatch(addItem())}><Plus size={14} /> Add item</button>
            <button className="quiet-button" onClick={() => dispatch(clearCart())}>Clear cart</button>
          </div>
          <div className="automation-note"><Code2 size={15} /><span>Redux Toolkit state is accessible across every page.</span></div>
        </Panel>
        <Panel className="state-practice-card">
          <div className="panel-heading"><div><h2>Context workflow</h2><p>Shared status from React Context</p></div><span className="state-chip context-chip">CONTEXT</span></div>
          <div className="context-demo">
            <div className={`context-pulse ${isRunning ? "running" : ""}`}><Activity size={21} /></div>
            <div><strong>{isRunning ? "Workflow running" : runs ? "Workflow complete" : "Ready to run"}</strong><span>{runs ? `${runs} successful run${runs === 1 ? "" : "s"}` : "Run the demo and observe shared state"}</span></div>
          </div>
          <button className="primary-button context-run" onClick={runDemo} disabled={isRunning} data-testid="run-context-workflow">
            {isRunning ? <LoaderCircle className="spin" size={15} /> : <Play size={14} fill="currentColor" />}{isRunning ? "Running..." : "Run workflow"}
          </button>
          <div className="automation-note"><Code2 size={15} /><span>{lastRun ? `Last completed at ${lastRun}` : "Workflow status is provided by AutomationContext."}</span></div>
        </Panel>
      </section>
    </>
  );
}
