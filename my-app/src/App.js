import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/Landingpage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VehiclesPage from "./pages/VehiclesPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Vehicles" element={<VehiclesPage />}/>
      </Routes>
    </Router>
  );
}

export default App;
