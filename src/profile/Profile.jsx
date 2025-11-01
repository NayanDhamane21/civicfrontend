import React, { useState, useEffect } from "react";
import { Card, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Nayan Vidyadhar Dhamane",
    email: "nayan@example.com",
    phone: "9876543210",
    location: "Pune, Maharashtra",
    joinedDate: "January 2025",
    bio: "Passionate about improving civic infrastructure and community engagement through technology.",
  });

  const [editMode, setEditMode] = useState(false);
  const [updatedUser, setUpdatedUser] = useState({ ...user });

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleSave = () => {
    setUser(updatedUser);
    setEditMode(false);
  };

  const handleChange = (e) => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Card
        className="shadow-lg p-4 rounded-4"
        style={{
          width: "90%",
          maxWidth: "600px",
          background: "white",
          border: "none",
        }}
      >
        <div className="text-center mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="User Avatar"
            className="rounded-circle shadow"
            width="120"
            height="120"
          />
          <h3 className="mt-3 fw-bold text-primary">{user.name}</h3>
          <p className="text-muted">Joined: {user.joinedDate}</p>
        </div>

        {!editMode ? (
          <>
            <div className="px-3">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Location:</strong> {user.location}</p>
              <p><strong>Bio:</strong> {user.bio}</p>
            </div>
            <div className="text-center mt-4">
              <Button variant="primary" className="px-4 rounded-pill" onClick={handleEdit}>
                Edit Profile
              </Button>
            </div>
          </>
        ) : (
          <Form className="px-3">
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={updatedUser.name}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={updatedUser.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={updatedUser.phone}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={updatedUser.location}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Bio</Form.Label>
              <Form.Control
                as="textarea"
                name="bio"
                rows={3}
                value={updatedUser.bio}
                onChange={handleChange}
              />
            </Form.Group>

            <div className="text-center">
              <Button
                variant="success"
                className="px-4 me-2 rounded-pill"
                onClick={handleSave}
              >
                Save
              </Button>
              <Button
                variant="secondary"
                className="px-4 rounded-pill"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </Button>
            </div>
          </Form>
        )}
      </Card>
    </div>
  );
};

export default Profile;
