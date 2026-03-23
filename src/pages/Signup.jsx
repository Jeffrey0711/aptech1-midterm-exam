import React, { useState } from "react";

function Signup() {

 // state variables
 const [firstName, setFirstName] = useState("");
 const [surname, setSurname] = useState("");
 const [username, setUsername] = useState("");
 const [password, setPassword] = useState("");
 const [email, setEmail] = useState("");

 // submit handler
 const handleSubmit = (event) => {
 event.preventDefault();

 console.log("First Name:", firstName);
 console.log("Surname:", surname);
 console.log("Username:", username);
 console.log("Password:", password);
 console.log("Email:", email);

 alert("Form Submitted Successfully!");
 };

 return (
 <div style={{ textAlign: "center" }}>
 <h2>Signup Form</h2>

 <form onSubmit={handleSubmit}>

 <div>
 <input
 type="text"
 placeholder="First Name"
 value={firstName}
 onChange={(e) => setFirstName(e.target.value)}
 />
 </div>

 <br />

 <div>
 <input
 type="text"
 placeholder="Surname"
 value={surname}
 onChange={(e) => setSurname(e.target.value)}
 />
 </div>

 <br />

 <div>
 <input
 type="text"
 placeholder="Username"
 value={username}
 onChange={(e) => setUsername(e.target.value)}
 />
 </div>

 <br />

 <div>
 <input
 type="password"
 placeholder="Password"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 />
 </div>

 <br />

 <div>
 <input
 type="email"
 placeholder="Email"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 />
 </div>

 <br />

 <button type="submit">Submit</button>

 </form>
 </div>
 );
}

export default Signup;