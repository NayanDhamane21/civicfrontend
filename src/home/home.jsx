import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Button, Form } from "react-bootstrap";
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaComment } from "react-icons/fa";

const Home = () => {
  // --- Demo data (can later be fetched from backend) ---
  const [reports, setReports] = useState([
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      description: "Pothole near main street causing traffic jams.",
      location: "Pune, Maharashtra",
      likes: 12,
      comments: ["Need quick fix!", "I saw this too."]
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      description: "Streetlight not working in the residential area.",
      location: "Nashik, Maharashtra",
      likes: 8,
      comments: []
    }
  ]);

  const [liked, setLiked] = useState({});
  const [commentText, setCommentText] = useState("");

  // --- Handle Like ---
  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    setReports((prevReports) =>
      prevReports.map((r) =>
        r.id === id
          ? { ...r, likes: liked[id] ? r.likes - 1 : r.likes + 1 }
          : r
      )
    );
  };

  // --- Handle Comment ---
  const handleComment = (id) => {
    if (commentText.trim() === "") return;
    setReports((prevReports) =>
      prevReports.map((r) =>
        r.id === id
          ? { ...r, comments: [...r.comments, commentText] }
          : r
      )
    );
    setCommentText("");
  };

  return (
    <div
      className="container py-4"
      style={{
        background: "linear-gradient(to bottom right, #e8f5e9, #a5d6a7)",
        minHeight: "100vh",
      }}
    >
      <h2 className="text-center mb-4 fw-bold text-success">Community Feed</h2>

      <div className="row justify-content-center">
        {reports.map((report) => (
          <div key={report.id} className="col-md-6 mb-4">
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Img
                variant="top"
                src={report.image}
                style={{ borderTopLeftRadius: "1rem", borderTopRightRadius: "1rem", height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Text className="text-secondary mb-2">
                  {report.description}
                </Card.Text>
                <p className="text-muted">
                  <FaMapMarkerAlt className="me-2 text-danger" />
                  {report.location}
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <Button
                    variant="light"
                    className="d-flex align-items-center"
                    onClick={() => toggleLike(report.id)}
                  >
                    {liked[report.id] ? (
                      <FaHeart className="text-danger me-2" />
                    ) : (
                      <FaRegHeart className="me-2" />
                    )}
                    {report.likes}
                  </Button>

                  <Form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                    <Form.Control
                      type="text"
                      placeholder="Add comment..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="me-2"
                    />
                    <Button
                      variant="success"
                      onClick={() => handleComment(report.id)}
                    >
                      <FaComment />
                    </Button>
                  </Form>
                </div>

                <div className="mt-3">
                  {report.comments.map((c, idx) => (
                    <p key={idx} className="small text-muted mb-1">
                      💬 {c}
                    </p>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
