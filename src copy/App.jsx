import React from "react";
import { BrowserRouter as Router,Route,Routes, Link } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Success from "./pages/Success";
import Profile from "./pages/Profile";

function App() {
return (
<Router>
<div style={{ textAlign: "center", marginTop: "20px" }}>

{/* Navigation Bar */}
<nav>
<Link to="/" style={{ margin: "10px" }}>Home</Link>
<Link to="/signup" style={{ margin: "10px" }}>Signup</Link>
<Link to="/success" style={{ margin: "10px" }}>Success</Link>
<Link to="/profile" style={{ margin: "10px" }}>Profile</Link>
</nav>

{/* Routes */}
<Routes>
<Route path="/" element={<Home />} />
<Route path="/signup" element={<Signup />} />
<Route path="/success" element={<Success />} />
<Route path="/profile" element={<Profile />} />
</Routes>
</div>
    </Router>
  );
}

