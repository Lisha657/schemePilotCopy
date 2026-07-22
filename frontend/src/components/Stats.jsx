import "./Stats.css";
import { FaUniversity, FaUsers, FaRobot, FaCheckCircle } from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaUniversity />,
      value: "35+",
      label: "Government Schemes",
    },
    {
      icon: <FaUsers />,
      value: "28",
      label: "States Covered",
    },
    {
      icon: <FaRobot />,
      value: "AI Powered",
      label: "Smart Recommendations",
    },
    {
      icon: <FaCheckCircle />,
      value: "100%",
      label: "Free to Use",
    },
  ];

  return (
    <section className="stats-section">
      {stats.map((item, index) => (
        <div className="stat-card" key={index}>
          <div className="stat-icon">{item.icon}</div>

          <h2>{item.value}</h2>

          <p>{item.label}</p>
        </div>
      ))}
    </section>
  );
}

export default Stats;