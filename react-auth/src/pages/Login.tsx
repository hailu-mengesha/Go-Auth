/*import React from "react";
import {useState, SyntheticEvent } from "react";
const Login = () => {
      const [password, setPassword] = useState('');
      const [email, setEmail] = useState('');

      const submit = async (e: SyntheticEvent) => {
        e.preventDefault();
        await fetch('http://localhost:4000/api/login',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            body: JSON.stringify({
                email,
                password
            })
        });

      }
    return (
      <main className="form-signin w-100 m-auto"> 
        <form onSubmit={submit}> 
          <h1 className="h3 mb-3 fw-normal">Please sign in</h1> 
          
            <input type="email" className="form-control"  placeholder="name@example.com"
              onChange={e => setEmail(e.target.value)}
            /> 
          
              <label></label>
            <input type="password" className="form-control"  placeholder="Password"
              onChange={e => setPassword(e.target.value)}
            /> 
          
              <label></label>
            <input className="form-check-input" type="checkbox" value="remember-me" id="checkDefault"/> 
              <label></label>
             <button className="btn btn-primary w-100 py-2" type="submit">Sign in</button> 
        </form> 
      </main>
    );
};

export default Login;
*/
import React, { useState, SyntheticEvent } from "react";
import { Navigate } from "react-router-dom";

const Login = (props: { setName: (name: string) => void}) => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
    const [navigate, setNavigate] = useState(false);

  const submit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setError(null);

    try {
  const res = await fetch("http://localhost:4000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error(`Login failed: ${res.status}`);
  }

  const data = await res.json();
  console.log("Login success:", data);

  // ✅ set the name here
  props.setName(data.name);
  setNavigate(true);

} catch (err: any) {
  console.error("Login error:", err);
  setError("Login failed. Please check your credentials.");
}

  };
  if (navigate){
          return <Navigate to = "/"/>;
      }

  return (
    <main className="form-signin w-100 m-auto">
      <form onSubmit={submit}>
        <h1 className="h3 mb-3 fw-normal">Please sign in</h1>

        <input
          type="email"
          className="form-control"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button className="btn btn-primary w-100 py-2" type="submit">
          Sign in
        </button>
      </form>
    </main>
  );
};

export default Login;