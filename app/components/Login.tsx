// componet/login.tsx
import React from 'react';
import './Login.css';

export default function Login() {
  return (
    <div className="card neumo">
      <div className="card2 neumo">
        <form className="form">
          <p id="heading" className="text-accent-blue text-2xl font-bold mb-4">
            Login
          </p>

          {/* Campo usuario */}
          <div className="field">
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              height="16"
              width="16"
              xmlns="http://www.w3.org/2000/svg"
              className="input-icon"
            >
              <path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032..." />
            </svg>
            <input
              type="text"
              className="input-field"
              placeholder="Username"
              autoComplete="off"
            />
          </div>

          {/* Campo contraseña */}
          <div className="field">
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              height="16"
              width="16"
              xmlns="http://www.w3.org/2000/svg"
              className="input-icon"
            >
              <path d="M8 1a2 2 0 0 1 2 2v4H6V3..." />
            </svg>
            <input
              type="password"
              className="input-field"
              placeholder="Password"
            />
          </div>

          {/* Botones principales */}
          <div className="btn flex gap-4 mt-4">
            <button type="submit" className="button1 neumo">
              Login
            </button>
            <button type="button" className="button2 neumo">
              Sign Up
            </button>
          </div>

          {/* Botón secundario */}
          <button type="button" className="button3 neumo mt-4">
            Forgot Password
          </button>
        </form>
      </div>
    </div>
  );
}
