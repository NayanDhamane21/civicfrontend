import { Link, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-dark bg-primary fixed-bottom">
      <div className="container-fluid d-flex justify-content-around">
        <Link
          to="/"
          className={`text-white text-center text-decoration-none ${location.pathname === "/" ? "fw-bold" : ""}`}
        >
          <i className="bi bi-house-door-fill fs-4"></i>
          <div>Home</div>
        </Link>

        <Link
          to="/newpost"
          className={`text-white text-center text-decoration-none ${location.pathname === "/newpost" ? "fw-bold" : ""}`}
        >
          <i className="bi bi-plus-square-fill fs-4"></i>
          <div>New Post</div>
        </Link>

        <Link
          to="/mypost"
          className={`text-white text-center text-decoration-none ${location.pathname === "/mypost" ? "fw-bold" : ""}`}
        >
          <i className="bi bi-file-earmark-text-fill fs-4"></i>
          <div>My Posts</div>
        </Link>

        <Link
          to="/profile"
          className={`text-white text-center text-decoration-none ${location.pathname === "/profile" ? "fw-bold" : ""}`}
        >
          <i className="bi bi-person-fill fs-4"></i>
          <div>Profile</div>
        </Link> 

        <Link
          to="/admin"
          className={`text-white text-center text-decoration-none ${location.pathname === "/admin" ? "fw-bold" : ""}`}
        >
          <i className="bi bi-person-fill fs-4"></i>
          <div>admin</div>
        </Link>
      </div>
    </nav>
  );
};

export default Footer;
