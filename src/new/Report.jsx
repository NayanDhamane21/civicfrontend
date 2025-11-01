import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function ReportIssue() {
  const [formData, setFormData] = useState({
    image: null,
    description: "",
    location: "",
    category: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    alert("Complaint submitted successfully!");
  };

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center mb-4 text-primary fw-bold">
                Report a Civic Issue
              </h3>

              <form onSubmit={handleSubmit}>
                {/* Image Upload */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Upload Image</label>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="form-control"
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    placeholder="Describe the issue..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                {/* Location */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    placeholder="Enter location or allow GPS"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Category Dropdown */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Category</label>
                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Road">🛣️ Road</option>
                    <option value="Streetlight">💡 Streetlight</option>
                    <option value="Water">💧 Water</option>
                    <option value="Sanitation">🚽 Sanitation</option>
                    <option value="Trash">🗑️ Trash</option>
                    <option value="Other">🔧 Other</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary fw-semibold rounded-pill py-2"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportIssue;
