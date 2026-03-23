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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Za-z]{2,}$/.test(formData.firstName)) {
      newErrors.firstName = "First name must be letters only, min 2 chars";
    }
    if (!/^[A-Za-z]{2,}$/.test(formData.surname)) {
      newErrors.surname = "Surname must be letters only, min 2 chars";
    }
    if (!/^[A-Za-z0-9._-]+$/.test(formData.username)) {
      newErrors.username = "Invalid username format";
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,16}$/.test(formData.password)) {
      newErrors.password = "Password must be 8–16 chars, include uppercase, lowercase, number, special char";
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    return newErrors;
};

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      console.log("Form submitted successfully:", formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" />
        {errors.firstName && <p style={{color:"red"}}>{errors.firstName}</p>}
      </div>
      <div>
        <input name="surname" value={formData.surname} onChange={handleChange} placeholder="Surname" />
        {errors.surname && <p style={{color:"red"}}>{errors.surname}</p>}
      </div>
      <div>
        <input name="username" value={formData.username} onChange={handleChange} placeholder="Username" />
        {errors.username && <p style={{color:"red"}}>{errors.username}</p>}
      </div>
      <div>
        <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" />
        {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
      </div>
      <div>
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
        {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
      </div>
      <button type="submit">Sign Up</button>
    </form>
  );
}