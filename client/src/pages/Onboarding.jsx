// client/src/pages/Onboarding.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

const Onboarding = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    platformRole: "Both",
    skills: "",
    interests: "",
    location: ""
  });

  // CLEAN & UNIFIED SUBMIT FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Prepare the payload (converting strings to arrays)
      const payload = {
        role: formData.platformRole, // Matches your User model 'role' field
        location: formData.location,
        skills: formData.skills ? formData.skills.split(",").map(s => s.trim()) : [],
        interests: formData.interests ? formData.interests.split(",").map(i => i.trim()) : []
      };
      
      // 2. USE THE CORRECT URL: /auth/profile
      // This matches your backend route: router.route("/profile").put(...)
      const res = await API.put("/auth/profile", payload);
      
      if (res.status === 200 || res.status === 201) {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Onboarding failed:", err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 px-6">
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold mb-2">Welcome to Helplytics</h2>
        <p className="text-gray-600 text-sm mb-6">Let's set up your profile so we can connect you with the right people.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">How do you want to use the platform?</label>
            <select 
              className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-black"
              value={formData.platformRole}
              onChange={(e) => setFormData({...formData, platformRole: e.target.value})}
            >
              <option value="Need Help">I need help learning</option>
              <option value="Can Help">I want to help others</option>
              <option value="Both">Both</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Skills (comma separated)</label>
            <input 
              type="text" placeholder="e.g. React, Node.js, Python"
              className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-black"
              value={formData.skills} onChange={(e) => setFormData({...formData, skills: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input 
              type="text" placeholder="e.g. Remote, Karachi"
              className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-black"
              value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <button type="submit" className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors mt-4">
            Complete Profile
          </button>
        </form>
      </div>
    </div>
  );
};
export default Onboarding;