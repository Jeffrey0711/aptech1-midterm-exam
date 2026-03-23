import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  // initialize form
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({ mode: "onChange" });

  const onSubmit = (data) => {
    console.log("Form submitted successfully:", data);
    navigate("/success"); // ✅ redirect after submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* First Name */}
      <div>
        <input
          {...register("firstName", {
            required: "First name is required",
            pattern: {
              value: /^[A-Za-z\s]{2,}$/,
              message: "Letters only, min 2 chars"
            }
          })}
          placeholder="First Name"
        />
        {errors.firstName && <p style={{ color: "red" }}>{errors.firstName.message}</p>}
      </div>
      {/* Username */}
      <div>
        <input
          {...register("username", {
            required: "Username is required",
            pattern: {
              value: /^[A-Za-z0-9_.-]+$/,
              message: "Letters, numbers, dot, underscore, hyphen only"
            }
          })}
          placeholder="Username"
        />
        {errors.username && <p style={{ color: "red" }}>{errors.username.message}</p>}
      </div>

      {/* Password */}
      <div>
        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            pattern: {
              value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,16}$/,
              message: "8–16 chars, include uppercase, lowercase, number, special char"
            }
          })}
          placeholder="Password"
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}
      </div>

      {/* Email */}
      <div><input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email format"
            }
          })}
          placeholder="Email"
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      </div>

      {/* Submit */}
      <button type="submit" disabled={!isValid}>Sign Up</button>
    </form>
  );
}

