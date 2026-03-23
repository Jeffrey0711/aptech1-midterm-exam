import { useState } from "react";

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    username: "",
    password: "",
    email: ""
  });
  const [errors, setErrors] = useState({});

  const nameRegex = /^[A-Za-z\s]{2,}$/;
  const usernameRegex = /^[A-Za-z0-9_.-]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,16}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (name, value) => {
    switch (name) {
      case "firstName":
        return nameRegex.test(value) ? "" : "First name must be letters only, min 2 chars";
      case "surname":
        return nameRegex.test(value) ? "" : "Surname must be letters only, min 2 chars";
      case "username":
        return usernameRegex.test(value) ? "" : "Invalid username format";
      case "password":
        return passwordRegex.test(value) ? "" : "Password must be 8–16 chars, include uppercase, lowercase, number, special char";
      case "email":
        return emailRegex.test(value) ? "" : "Invalid email format";
      default:
        return "";
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    const errorMsg = validateField(name, value);
    setErrors({ ...errors, [name]: errorMsg });
  };

  const isFormValid = () => {
    return Object.values(errors).every((err) => err === "") &&
           Object.values(formData).every((val) => val !== "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      console.log("Form submitted successfully:", formData);
      navigate("/success"); 
    } else {
      console.log("Form has errors");
    }
  };


  return (
    <form onSubmit={handleSubmit}>
      {["firstName","surname","username","password","email"].map((field) => (
        <div key={field}>
          <input
            type={field === "password" ? "password" : field === "email" ? "email" : "text"}
            name={field}
            value={formData[field]}
            onChange={handleChange}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            style={{ borderColor: errors[field] ? "red" : "black" }}
          />
          {errors[field] && <p style={{ color: "red" }}>{errors[field]}</p>}
        </div>
      ))}
      <button type="submit" disabled={!isFormValid()}>Sign Up</button>
    </form>
  );
}

