import { useState } from "react";
import "./SchemeForm.css";

function SchemeForm({ onSearch }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    state: "",
    occupation: "",
    category: "",
    income: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  };

  return (
    <section className="form-section">
      <div className="form-card">
        <div className="form-header">
          <h2>Tell us about yourself</h2>
          <p>
            We'll match you with government schemes tailored to your profile.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Age</label>
              <input
                type="number"
                name="age"
                placeholder="Enter your age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="input-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                placeholder="Enter your state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Occupation</label>
              <select
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                required
              >
                <option value="">Select Occupation</option>
                <option>Student</option>
                <option>Farmer</option>
                <option>Employee</option>
                <option>Self Employed</option>
                <option>Unemployed</option>
              </select>
            </div>

            <div className="input-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option>General</option>
                <option>OBC</option>
                <option>SC</option>
                <option>ST</option>
              </select>
            </div>

            <div className="input-group full-width">
              <label>Annual Income (₹)</label>
              <input
                type="number"
                name="income"
                placeholder="Enter annual income"
                value={formData.income}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button className="search-btn" type="submit">
            ✨ Find My Schemes
          </button>
        </form>
      </div>
    </section>
  );
}

export default SchemeForm;