import { useState } from "react";
import { MessageSquare, MousePointer2 } from "lucide-react";
import PageHeading from "../components/layout/PageHeading.jsx";
import PracticeStats from "../components/overview/PracticeStats.jsx";
import Panel from "../components/ui/Panel.jsx";
import Modal from "../components/ui/Modal.jsx";

export default function ModalPlaygroundPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <PageHeading title="Modal playground" description="Practice opening, inspecting, and dismissing accessible dialogs." />
      <PracticeStats />
      <Panel className="modal-practice-panel">
        <div className="modal-practice-art"><MessageSquare size={25} /></div>
        <div className="modal-practice-copy">
          <span className="state-chip">DIALOG SCENARIO</span>
          <h2>Try a modal interaction</h2>
          <p>Open the dialog, inspect its heading and description, then close it with the close button, Escape, or the backdrop.</p>
          <button className="primary-button" onClick={() => setIsModalOpen(true)} data-testid="open-practice-modal">
            <MousePointer2 size={14} /> Open practice modal
          </button>
        </div>
      </Panel>
      <Modal
        open={isModalOpen}
        title="Ready to practice?"
        description="This is a reusable, controlled modal dialog."
        icon={MessageSquare}
        onClose={() => setIsModalOpen(false)}
        testId="practice-modal"
      >
        <div className="modal-practice-content">
          <p>Use Selenium to verify this dialog is visible, then dismiss it using one of the available controls.</p>
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={() => setIsModalOpen(false)} data-testid="close-practice-modal">Close dialog</button>
            <button type="button" className="primary-button" onClick={() => setIsModalOpen(false)} data-testid="confirm-practice-modal">Got it</button>
          </div>
        </div>
      </Modal>
    </>
  );
}
