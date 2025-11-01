import { Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import FooterAdmin from "./components/adminfooter.jsx";

// User pages
import Home from "./home/home.jsx";
import ReportIssue from "./new/Report.jsx";
import MyReports from "./myposts/Myreports.jsx";
import Profile from "./profile/Profile.jsx";

// Admin pages
import DashboardAdmin from "./dashboardadmin/DashboardAdmin.jsx";
import Complaints from "./complaints/complaints.jsx";
import AdminAnalysis from "./analysis/AdminAnalysis.jsx";
import AdminProfile from "./adminprofile/AdminProfile.jsx";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="pb-5">
      <Routes>
        {/* ---------- User Routes ---------- */}
        <Route path="/" element={<Home />} />
        <Route path="/newpost" element={<ReportIssue />} />
        <Route path="/mypost" element={<MyReports />} />
        <Route path="/profile" element={<Profile />} />

        {/* ---------- Admin Routes ---------- */}
        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="/admin/complaints" element={<Complaints />} />
        <Route path="/admin/analysis" element={<AdminAnalysis />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
      </Routes>

      {/* ---------- Footer (Conditional) ---------- */}
      {isAdminRoute ? <FooterAdmin /> : <Footer />}
    </div>
  );
}

export default App;
