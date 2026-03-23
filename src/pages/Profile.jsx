import { useParams } from "react-router-dom";

export default function Profile() {
  const { username } = useParams();

  // Dummy profile data
  const profiles = [
    { username: "Jeffrey", firstName: "Fernando Jeffrey", surname: "R.", email: "jeffrey@example.com" },
    { username: "Alice", firstName: "Alice", surname: "Smith", email: "alice@example.com" },
    { username: "Bob", firstName: "Bob", surname: "Johnson", email: "bob@example.com" }
  ];

  // Find matching profile
  const profile = profiles.find((p) => p.username.toLowerCase() === username.toLowerCase());

  if (!profile) {
    return <h2 style={{ textAlign: "center" }}>Profile not found</h2>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Profile Page</h2>
      <p><strong>Username:</strong> {profile.username}</p>
      <p><strong>First Name:</strong> {profile.firstName}</p>
      <p><strong>Surname:</strong> {profile.surname}</p>
      <p><strong>Email:</strong> {profile.email}</p>
    </div>
  );
}
