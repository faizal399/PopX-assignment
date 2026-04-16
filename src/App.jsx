import { Route, Routes, BrowserRouter } from "react-router-dom";
import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <BrowserRouter>
      <div className="mobile-wrapper">
        <div className="mobile-container">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile/>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;