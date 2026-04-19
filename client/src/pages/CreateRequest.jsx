import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

const CreateRequest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Technical",
    urgency: "Medium",
    tags: "",
    location: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        // Convert comma string to array for the backend
        tags: formData.tags.split(",").map(t => t.trim()).filter(t => t !== "")
      };

      const res = await API.post("/requests", payload);
      
      if (res.status === 201) {
        alert("Request posted successfully!");
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Submission error:", err.response?.data?.message || err.message);
      alert("Failed to post: " + (err.response?.data?.message || "Check all fields"));
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <h2 className="text-3xl font-black mb-6 tracking-tighter">Create a Help Request</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Title</label>
            <input 
              type="text" required className="w-full border border-gray-200 rounded-xl p-3"
              value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Description</label>
            <textarea 
              required className="w-full border border-gray-200 rounded-xl p-3 h-32"
              value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Category</label>
              <select className="w-full border border-gray-200 rounded-xl p-3"
                value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                <option>Technical</option>
                <option>Design</option>
                <option>Business</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Urgency</label>
              <select className="w-full border border-gray-200 rounded-xl p-3"
                value={formData.urgency} onChange={(e) => setFormData({...formData, urgency: e.target.value})}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Location</label>
            <input 
              type="text" className="w-full border border-gray-200 rounded-xl p-3" placeholder="e.g. Remote or Karachi"
              value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Tags (comma separated)</label>
            <input 
              type="text" className="w-full border border-gray-200 rounded-xl p-3" placeholder="React, CSS, Node"
              value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})}
            />
          </div>
          <button type="submit" className="w-full bg-brand-teal text-white py-4 rounded-full font-black text-lg">
            Publish Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;