import { useNavigate } from "react-router-dom";
const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div className="welcome-container rubik-medium">
        <div>
          <h1>Welcome To PopX</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>

        <div className="btn-container">
          <button onClick={() => navigate("/signup")} className="Create-btn">
            Create Account
          </button>

          <button onClick={() => navigate("/login")} className="Login-btn">
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
