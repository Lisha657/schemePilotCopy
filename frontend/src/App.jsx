import { useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import SchemeForm from "./components/SchemeForm";
import SchemeCard from "./components/SchemeCard";
import DetailsModal from "./components/DetailsModal";
import Loader from "./components/Loader";
import AISidebar from "./components/AISidebar";
import Stats from "./components/Stats";

import "./App.css";

function App() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedScheme, setSelectedScheme] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  // ================= SEARCH =================

  const handleSearch = async (formData) => {
    setLoading(true);

    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/eligible",
        {
          params: {
            age: formData.age,
            income: formData.income,
            state: formData.state,
            occupation: formData.occupation,
            gender: formData.gender,
            category: formData.category,
          },
        }
      );

      const eligibleSchemes = response.data;

      // Show schemes immediately
      setSchemes(eligibleSchemes);

      // Open AI sidebar
      setIsSidebarOpen(true);

      // Clear previous recommendation
      setRecommendation(null);

      // Hide loader
      setLoading(false);

      // AI recommendation in background
      axios
        .post("http://127.0.0.1:8000/recommend", {
          user: formData,
          schemes: eligibleSchemes,
        })
        .then((response) => {
          setRecommendation(response.data.recommendation);
        })
        .catch((error) => {
          console.error(error);

          setRecommendation({
            bestScheme: "Unavailable",
            whyEligible:
              "Unable to generate AI recommendation.",
            benefits: [],
            documents: [],
            deadline: "",
            tips: "",
          });
        });

    } catch (error) {
      console.error(error);
      alert("Unable to fetch schemes.");
      setLoading(false);
    }
  };

  // ================= DETAILS =================

  const handleViewDetails = (scheme) => {
    setSelectedScheme(scheme);
  };

  const closeModal = () => {
    setSelectedScheme(null);
  };

  // ================= FILTER =================

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = scheme.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      scheme.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // ================= UI =================

  return (
   <div className="app">
  <Navbar />

  <Stats />

  <SchemeForm onSearch={handleSearch} />

  {loading && <Loader />}

      {loading && <Loader />}

      {!loading && schemes.length > 0 && (
        <>
          <div className="filter-container">

            <div className="search-wrapper">
              <span className="search-icon">🔍</span>

              <input
                type="text"
                placeholder="Search government schemes..."
                className="search-input"
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
              />
            </div>

            <select
              className="category-select"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }
            >
              <option>All</option>
              <option>Education</option>
              <option>Agriculture</option>
              <option>Women</option>
              <option>Health</option>
              <option>Employment</option>
              <option>Housing</option>
              <option>Business</option>
              <option>Disability</option>
              <option>Senior Citizen</option>
            </select>
          </div>

          <h3 className="result-count">
            {filteredSchemes.length} Scheme(s) Found
          </h3>

          <div className="scheme-grid">
            {filteredSchemes.length > 0 ? (
              filteredSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  onViewDetails={handleViewDetails}
                />
              ))
            ) : (
              <p className="empty-message">
                No schemes match your search.
              </p>
            )}
          </div>
        </>
      )}

      <button
        className="ai-open-btn"
        onClick={() => setIsSidebarOpen(true)}
      >
        🤖 AI
      </button>

      <DetailsModal
        scheme={selectedScheme}
        onClose={closeModal}
      />

      <AISidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        recommendation={recommendation}
      />
    </div>
  );
}

export default App;