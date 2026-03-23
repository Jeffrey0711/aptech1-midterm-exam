import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Success from "./pages/Success";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <nav style={{ margin: "20px" }}>
        <Link to="/" style={{ margin: "10px" }}>Home</Link>
        <Link to="/signup" style={{ margin: "10px" }}>Signup</Link>
        <Link to="/success" style={{ margin: "10px" }}>Success</Link>
        {/* Example dynamic link */}
        <Link to="/profile/Jeffrey" style={{ margin: "10px" }}>Profile (Jeffrey)</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/success" element={<Success />} />
        {/* Dynamic route */}
        <Route path="/profile/:username" element={<Profile />} />
      </Routes>
    </Router>
  );
}
export default App;
