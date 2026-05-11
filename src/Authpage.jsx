import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Poppins:wght@400;500;600&display=swap');

  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Poppins', sans-serif;
    background: #e8e8f0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .auth-wrapper {
    display: flex;
    width: 700px;
    min-height: 380px;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  }

  .left-panel {
    flex: 1;
    background: linear-gradient(160deg, #5bc8d0 0%, #3a9ab5 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 30px;
    gap: 16px;
  }

  .left-panel h1 {
    font-family: 'Nunito', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: #ffffff;
    text-align: center;
  }

  .left-panel p {
    font-size: 0.9rem;
    color: rgba(12, 0, 0, 0.85);
    text-align: center;
  }

  .login-btn {
    margin-top: 16px;
    padding: 10px 36px;
    background: #ffffff;
    border: none;
    border-radius: 6px;
    font-family: 'Nunito', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #333;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
  }

  .login-btn:hover {
    background: #f0f0f0;
    transform: translateY(-1px);
  }

  .right-panel {
    flex: 1.2;
    background: linear-gradient(160deg, #9b8ec4 0%, #7b6bb0 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 36px;
    gap: 18px;
  }

  .right-panel h2 {
    font-family: 'Nunito', sans-serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #030000;
    margin-bottom: 4px;
  }

  .input-field {
    width: 100%;
    padding: 12px 16px;
    background: #f4a8a8;
    border: none;
    border-radius: 8px;
    font-family: 'Poppins', sans-serif;
    font-size: 0.9rem;
    color: #333;
    outline: none;
    transition: background 0.2s;
  }

  .input-field::placeholder {
    color: #555;
  }

  .input-field:focus {
    background: #f7bebe;
  }

  .signup-btn {
    margin-top: 8px;
    padding: 10px 36px;
    background: #ccc5e0;
    border: none;
    border-radius: 6px;
    font-family: 'Poppins', sans-serif;
    font-size: 0.95rem;
    font-weight: 500;
    color: #333;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
  }

  .signup-btn:hover {
    background: #b8b0d8;
    transform: translateY(-1px);
  }
`;

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSignUp = () => {
    alert(`Sign Up attempted!\nName: ${name}\nEmail: ${email}`);
  };

  const handleLogin = () => {
    alert("Redirecting to Login...");
  };

  return (
    <>
      <style>{styles}</style>
      <div className="auth-wrapper">
  
        <div className="left-panel">
          <h1>Get Started</h1>
          <p>Already have an account</p>
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>

        <div className="right-panel">
          <h2>Create account</h2>
          <input
            className="input-field"
            type="email"
            placeholder="Email:"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="input-field"
            type="password"
            placeholder="Password:"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            className="input-field"
            type="text"
            placeholder="Name:"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="signup-btn" onClick={handleSignUp}>
            Sign Up
          </button>
        </div>
      </div>
    </>
  );
}