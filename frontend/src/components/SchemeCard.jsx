import "./SchemeCard.css";
import { FaUniversity, FaRupeeSign, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

function SchemeCard({ scheme, onViewDetails }) {
  return (
    <div className="scheme-card">
      <div className="card-top">
        <div className="icon-wrapper">
          <FaUniversity />
        </div>

        <div className="scheme-info">
          <h3>{scheme.name}</h3>
          <p>{scheme.government}</p>
        </div>

        <span className="category-badge">
          {scheme.category || "Scheme"}
        </span>
      </div>

      <div className="card-divider"></div>

      <div className="scheme-meta">
        <div className="meta-item">
          <FaRupeeSign />
          <span>
            Income ≤ ₹
            {scheme.incomeMax
              ? Number(scheme.incomeMax).toLocaleString("en-IN")
              : "No Limit"}
          </span>
        </div>

        <div className="meta-item">
          <FaMapMarkerAlt />
          <span>{scheme.state || "India"}</span>
        </div>
      </div>

      <button
        className="details-btn"
        onClick={() => onViewDetails(scheme)}
      >
        View Details
        <FaArrowRight />
      </button>
    </div>
  );
}

export default SchemeCard;