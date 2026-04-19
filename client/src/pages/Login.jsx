// client/src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setError("");
      const res = await API.post("/auth/login", { email, password });

      // Store token
      localStorage.setItem("token", res.data.accessToken);

      // Route based on onboarding status
      if (!res.data.user.skills || res.data.user.skills.length === 0) {
        navigate("/onboarding");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      const backendError = err.response?.data?.message || "Invalid email or password";
      setError(backendError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 md:p-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Panel: Dark Information Card */}
        <div className="bg-brand-dark text-white rounded-4xl p-10 md:p-14 flex flex-col justify-center shadow-lg">
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
            Community Access
          </p>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Enter the support network.
          </h1>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Log in to jump into a multi-page product flow designed for asking, offering, and tracking help with a premium interface.
          </p>
          
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
              Role-based entry for Need Help, Can Help, or Both
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
              Direct path into dashboard, requests, AI Center, and community feed
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
              Secure session powered by JWT Authentication
            </li>
          </ul>
        </div>

        {/* Right Panel: Login Form */}
        <div className="bg-brand-card rounded-4xl p-10 md:p-14 border border-gray-100 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-4">
            Login / Signup
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-8 leading-tight text-brand-text">
            Authenticate your community profile
          </h2>

          <form onSubmit={handleLogin} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Email</label>
                <input
                  type="email"
                  placeholder="community@helphub.ai"
                  className="w-full bg-white border border-gray-200 rounded-xl p-4 outline-none focus:border-brand-teal text-gray-800 transition-colors shadow-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-200 rounded-xl p-4 outline-none focus:border-brand-teal text-gray-800 transition-colors shadow-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-teal text-white py-4 rounded-full font-bold text-lg hover:bg-brand-tealHover transition-colors shadow-md disabled:opacity-70 mt-4"
            >
              {loading ? "Authenticating..." : "Continue to dashboard"}
            </button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              Don't have an account? <a href="/register" className="text-brand-teal font-semibold hover:underline">Register here</a>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Login;