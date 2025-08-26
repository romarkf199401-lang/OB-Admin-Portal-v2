"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import "./Login.css"; // ✅ connect to your Figma CSS

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"NFTE" | "FTE">("NFTE");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Example role-based auth
    if (role === "NFTE" && identifier === "12345" && password === "pass") {
      localStorage.setItem("role", "NFTE");
      router.push("/dashboard");
    } else if (role === "FTE" && identifier === "user@gmail.com" && password === "pass") {
      localStorage.setItem("role", "FTE");
      router.push("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="Login_1">
      <div className="Group_2626">
        <h1 className="Login">Login</h1>
        <span className="Sign_Up">Sign Up</span>

        {/* Role selector */}
        <div className="role-select">
          <label>
            <input
              type="radio"
              name="role"
              value="NFTE"
              checked={role === "NFTE"}
              onChange={() => setRole("NFTE")}
            />
            NFTE
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="FTE"
              checked={role === "FTE"}
              onChange={() => setRole("FTE")}
            />
            FTE
          </label>
        </div>

        <form onSubmit={handleLogin}>
          <div className="Rectangle_3">
            <input
              type="text"
              placeholder={role === "NFTE" ? "Ops ID" : "Gmail"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="username-input"
            />
          </div>

          <div className="Rectangle_12">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="password-input"
            />
          </div>

          <div className="Group_2497">
            <button type="submit" className="btn-primary">
              Login
            </button>
          </div>

          <div className="Group_2498">
            <button type="button" className="btn-google">
              Login with Google
            </button>
          </div>
        </form>
      </div>

      <div className="footer">
        <p className="Release_Notes">Release Notes</p>
        <p className="version">version 20.22.11</p>
        <p className="copyright">
          Copyright © 2023-24 BlueBird HR and services
        </p>
      </div>
    </div>
  );
}
