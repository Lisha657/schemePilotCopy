import "./DetailsModal.css";
import {
  FaTimes,
  FaUniversity,
  FaCheckCircle,
  FaFileAlt,
  FaExternalLinkAlt,
  FaGift,
} from "react-icons/fa";

function DetailsModal({ scheme, onClose }) {
  if (!scheme) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="modal-top">
          <div className="modal-icon">
            <FaUniversity />
          </div>

          <div>
            <h2 className="modal-title">{scheme.name}</h2>

            <div className="modal-government">
              <FaUniversity />
              <span>{scheme.government}</span>
            </div>
          </div>
        </div>

        <div className="modal-section">
          <h3>
            <FaCheckCircle />
            Eligibility
          </h3>

          <p>{scheme.eligibility}</p>
        </div>

        <div className="modal-section">
          <h3>
            <FaGift />
            Benefits
          </h3>

          <p>{scheme.benefits}</p>
        </div>

        <div className="modal-section">
          <h3>
            <FaFileAlt />
            Documents Required
          </h3>

          <ul>
            {scheme.documents?.map((doc, index) => (
              <li key={index}>{doc}</li>
            ))}
          </ul>
        </div>

        <a
          href={scheme.link}
          target="_blank"
          rel="noreferrer"
          className="official-link"
        >
          Visit Official Website
          <FaExternalLinkAlt />
        </a>

      </div>
    </div>
  );
}

export default DetailsModal;