import "./AISidebar.css";

function AISidebar({ isOpen, onClose, recommendation }) {
  return (
    <div className={`ai-sidebar ${isOpen ? "open" : ""}`}>
      <div className="ai-header">
        <div>
          <span className="ai-badge">POWERED BY AI</span>
          <h2>🤖 AI Recommendation</h2>
        </div>

        <button className="close-ai-btn" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="ai-content">
        {!recommendation ? (
          <div className="loading-ai">
            <div className="spinner"></div>
            <p>Generating recommendation...</p>
          </div>
        ) : (
          <>
            <div className="section">
              <h3>🏆 Best Scheme</h3>
              <p>{recommendation.bestScheme}</p>
            </div>

            <div className="section">
              <h3>✅ Why You're Eligible</h3>
              <p>{recommendation.whyEligible}</p>
            </div>

            <div className="section">
              <h3>🎁 Benefits</h3>

              <ul>
                {recommendation.benefits?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="section">
              <h3>📄 Documents Required</h3>

              <ul>
                {recommendation.documents?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="section">
              <h3>📅 Deadline</h3>
              <p>{recommendation.deadline}</p>
            </div>

            <div className="section">
              <h3>💡 Tips</h3>
              <p>{recommendation.tips}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AISidebar;