import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Badge } from "react-bootstrap";
import { FaMapMarkerAlt } from "react-icons/fa";

const MyReports = () => {
  // --- Demo user reports (replace with DB data later) ---
  const [myReports, setMyReports] = useState([
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      description: "Overflowing garbage bins near the market area.",
      location: "Kothrud, Pune",
      category: "Waste Management",
      status: "Resolved",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=800",
      description: "Broken streetlight in residential lane.",
      location: "Baner, Pune",
      category: "Streetlight",
      status: "Pending",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      description: "Pothole near main square, causing slow traffic.",
      location: "Hadapsar, Pune",
      category: "Road Maintenance",
      status: "In Progress",
    },
  ]);

  // --- Function to get badge color ---
  const getStatusBadge = (status) => {
    switch (status) {
      case "Resolved":
        return "success";
      case "In Progress":
        return "warning";
      default:
        return "secondary";
    }
  };

  return (
    <div
      className="container py-4"
      style={{
        background: "linear-gradient(to bottom right, #e8f5e9, #a5d6a7)",
        minHeight: "100vh",
      }}
    >
      <h2 className="text-center mb-4 fw-bold text-success">My Reports</h2>

      {myReports.length === 0 ? (
        <div className="text-center text-muted mt-5">
          <h5>No reports submitted yet.</h5>
          <p>Once you report an issue, it will appear here.</p>
        </div>
      ) : (
        <div className="row justify-content-center">
          {myReports.map((report) => (
            <div key={report.id} className="col-md-6 mb-4">
              <Card className="shadow-lg border-0 rounded-4">
                <Card.Img
                  variant="top"
                  src={report.image}
                  style={{
                    borderTopLeftRadius: "1rem",
                    borderTopRightRadius: "1rem",
                    height: "250px",
                    objectFit: "cover",
                  }}
                />
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="text-success fw-semibold mb-0">
                      {report.category}
                    </h5>
                    <Badge bg={getStatusBadge(report.status)} className="px-3 py-2">
                      {report.status}
                    </Badge>
                  </div>
                  <Card.Text className="text-secondary mb-2">
                    {report.description}
                  </Card.Text>
                  <p className="text-muted mb-0">
                    <FaMapMarkerAlt className="me-2 text-danger" />
                    {report.location}
                  </p>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReports;
