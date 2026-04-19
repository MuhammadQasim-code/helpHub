// client/src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../utils/api";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Both" // Default role matching your requirements
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setError("");
      // Call your backend register route
      const res = await API.post("/auth/register", formData);

      // Store the token
      localStorage.setItem("token", res.data.accessToken);

      // Redirect to dashboard (or onboarding if you build that next)
      navigate("/dashboard");
    } catch (err) {
      const backendError = err.response?.data?.message || "Failed to create account";
      setError(backendError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 md:p-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Panel: Dark Information Card */}
        <div className="bg-brand-dark text-white rounded-[2rem] p-10 md:p-14 flex flex-col justify-center shadow-lg relative overflow-hidden">
          {/* Subtle glow effect */}
          <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-brand-teal rounded-full blur-[100px] opacity-20"></div>

          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4 relative z-10">
            Join the Community
          </p>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight relative z-10">
            Become help that matters.
          </h1>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed relative z-10">
            Create an account to ask for guidance, offer your expertise, and build your trust score within a vibrant learning ecosystem.
          </p>
          
          <ul className="space-y-4 text-gray-400 text-sm relative z-10">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
              Get AI-powered matches for your requests
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
              Earn reputation badges for helping others
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
              Track your impact on the community leaderboard
            </li>
          </ul>
        </div>

        {/* Right Panel: Registration Form */}
        <div className="bg-brand-card rounded-[2rem] p-10 md:p-14 border border-gray-100 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-4">
            Sign Up
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-8 leading-tight text-brand-text">
            Create your profile
          </h2>

          <form onSubmit={handleRegister} className="space-y-5">
            
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name</label>
              <input
                type="text"
                placeholder="Ayesha Khan"
                className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 transition-colors shadow-sm"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Email Address</label>
              <input
                type="email"
                placeholder="ayesha@example.com"
                className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 transition-colors shadow-sm"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 transition-colors shadow-sm"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Your Role</label>
                <select
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 transition-colors shadow-sm appearance-none"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                  <option value="Both">Both (Help & Ask)</option>
                  <option value="Need Help">Need Help</option>
                  <option value="Can Help">Can Help</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100 mt-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-teal text-white py-4 rounded-full font-bold text-lg hover:bg-brand-tealHover transition-colors shadow-md disabled:opacity-70 mt-6"
            >
              {loading ? "Creating account..." : "Join the platform"}
            </button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              Already have an account? <Link to="/login" className="text-brand-teal font-semibold hover:underline">Log in here</Link>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Register;