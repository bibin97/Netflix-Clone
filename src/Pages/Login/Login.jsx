import React, { useState } from "react";
import logo from "../../assets/logo.png";
import "./Login.css";
import { login, signupEmailOnly, signup } from "../../Firebase";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [signState, setSignState] = useState("signup"); // toggle state
  const [signupStep, setSignupStep] = useState("email"); // email -> step1 -> step2 -> step3
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
  

  if (signState === "signup") {
    return (
      <div className="login">
        <div className="signup-header">
          <div className="header-left">
            <img src={logo} alt="Netflix Logo" className="brand-logo" />
          </div>
          <div className="header-right">
            <button className="lang-btn">English ▾</button>
            <button className="signin-btn" onClick={() => setSignState("signin")}>Sign In</button>
          </div>
        </div>

        {signupStep === "email" && (
          <div className="signup-hero">
            <h1>Unlimited movies, TV shows and more</h1>
            <p className="sub">Starts at ₹149. Cancel at any time.</p>
            <p className="prompt">Ready to watch? Enter your email to create or restart your membership.</p>
            <form className="email-form" onSubmit={async (e) => { e.preventDefault(); await signupEmailOnly(email); setSignupStep("step1"); }}>
              <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <button type="submit" className="get-started-btn">Get Started <span className="arrow">›</span></button>
            </form>
            <p className="signup-now">
              Already have an account?{" "}
              <span onClick={() => setSignState("signin")} className="switch-link">Sign in now</span>
            </p>
          </div>
        )}

        {signupStep === "step1" && (
          <div className="signup-hero">
            <h1>Finish setting up your account</h1>
            <p className="prompt">We will send a sign‑up link to <b>{email}</b> so you can use Netflix without a password on any device.</p>
            <button className="get-started-btn" onClick={() => setSignupStep("step2")}>Send Link</button>
          </div>
        )}

        {signupStep === "step2" && (
          <div className="signup-hero">
            <h1>Check your inbox</h1>
            <p className="prompt">We sent a sign‑up link to <b>{email}</b>. Tap the link in the email to finish setting up your account.</p>
            <button className="get-started-btn" onClick={() => alert(`Sign‑up link resent to ${email}`)}>Resend Link</button>
            <div style={{ marginTop: 12 }}>
              <button className="secondary-btn" onClick={() => setSignupStep("step3")}>Create Password Instead</button>
            </div>
          </div>
        )}

        {signupStep === "step3" && (
          <div className="signup-hero">
            <h1>Create a password to start your membership</h1>
            <form className="email-form" onSubmit={async (e) => { e.preventDefault(); await signup("", email, password); navigate("/"); }}>
              <input type="email" value={email} readOnly />
              <input type="password" placeholder="Add a password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="submit" className="get-started-btn">Next</button>
            </form>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="login">
      <img src={logo} alt="Netflix Logo" className="login-logo" />

      <div className="login-form">
        <h1>Sign In</h1>

        <form onSubmit={async (e) => { e.preventDefault(); await login(email, password); navigate("/"); }}>
          <input type="email" placeholder="Email or mobile number" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          <button type="submit">Sign In</button>

          <div className="or">OR</div>
          <button type="button" className="secondary-btn">Use a sign-in code</button>
          <a href="#" className="forgot">Forgot password?</a>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember me</label>
            </div>
          </div>
              <p className="signup-now">
            New to Netflix?{" "}
            <span onClick={() => setSignState("signup")} className="switch-link">
              Sign up now
            </span>
              </p>
            <p className="captcha-note">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <a href="#">Learn more.</a>
            </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
