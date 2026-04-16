import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Signup = () => {
    const navigate=useNavigate()
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const isValid =
    formData.fullName &&
    formData.phone &&
    formData.email &&
    formData.password;

  return (
    <div className="signup-page">
      <h1>Create your PopX account</h1>

      <div className="form-container">
        <div className="input-group">
          <label>Full Name<span>*</span></label>
          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Phone number<span>*</span></label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Email address<span>*</span></label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Password<span>*</span></label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Company name</label>
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
          />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?*</p>

          <label>
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={formData.agency === "yes"}
              onChange={handleChange}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              value="no"
              checked={formData.agency === "no"}
              onChange={handleChange}
            />
            No
          </label>
        </div>
      </div>

  
      <button
      onClick={()=>navigate("/profile")}
      className={`signup-btn ${isValid ? "active" : ""}`}>
        Create Account
      </button>
    </div>
  );
};

export default Signup;