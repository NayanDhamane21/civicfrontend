import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminProfile.css";

const AdminProfile = () => {
  const admin = {
    name: "Rohit Sharma",
    email: "rohit.admin@civicsync.gov.in",
    phone: "+91 98765 43210",
    role: "City Admin",
    location: "Mumbai Municipal Zone 3",
    joined: "March 2023",
    totalComplaints: 320,
    resolved: 270,
    inProgress: 35,
    pending: 15,
    efficiency: "88%",
  };

  return (
    <div className="admin-profile container py-4">
      <h4 className="text-light fw-bold mb-4">Admin Profile</h4>

      {/* Profile Card */}
      <div className="card bg-dark text-light rounded-4 border-0 p-3 mb-4 shadow-sm">
        <div className="d-flex align-items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin Avatar"
            className="admin-avatar me-3"
          />
          <div>
            <h5 className="mb-1">{admin.name}</h5>
            <p className="text-secondary mb-0">{admin.role}</p>
            <small className="text-muted">Joined {admin.joined}</small>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="card bg-dark text-light rounded-4 border-0 p-3 mb-4 shadow-sm">
        <h6 className="text-light mb-3">Personal Information</h6>
        <div className="info-grid">
          <div><strong>Email:</strong> <span>{admin.email}</span></div>
          <div><strong>Phone:</strong> <span>{admin.phone}</span></div>
          <div><strong>Location:</strong> <span>{admin.location}</span></div>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="card bg-dark text-light rounded-4 border-0 p-3 shadow-sm">
        <h6 className="text-light mb-3">Performance Overview</h6>
        <div className="row text-center">
          <div className="col-6 col-md-3 mb-3">
            <h4 className="text-success">{admin.resolved}</h4>
            <p className="small text-secondary">Resolved</p>
          </div>
          <div className="col-6 col-md-3 mb-3">
            <h4 className="text-info">{admin.inProgress}</h4>
            <p className="small text-secondary">In-Progress</p>
          </div>
          <div className="col-6 col-md-3 mb-3">
            <h4 className="text-warning">{admin.pending}</h4>
            <p className="small text-secondary">Pending</p>
          </div>
          <div className="col-6 col-md-3 mb-3">
            <h4 className="text-primary">{admin.efficiency}</h4>
            <p className="small text-secondary">Efficiency</p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="d-flex justify-content-between mt-4">
        <button className="btn btn-outline-light px-4">Edit Profile</button>
        <button className="btn btn-danger px-4">Logout</button>
      </div>
    </div>
  );
};

export default AdminProfile;
