import { FaRobot, FaTimes } from "react-icons/fa";

function AIExplanationModal({ open, explanation, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal ai-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="ai-header">
          <FaRobot className="ai-icon" />
          <h2>AI Explanation</h2>
        </div>

        <div className="ai-content">
          <p>{explanation}</p>
        </div>

        <button className="close-modal-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default AIExplanationModal;