import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";

const Explore = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State to track the active filters
  const [filters, setFilters] = useState({
    category: "All categories",
    urgency: "All urgency levels",
    skills: "",
    location: ""
  });

  // Fetch real data from MongoDB
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const { data } = await API.get("/requests");
        setRequests(data);
      } catch (err) {
        console.error("Failed to fetch requests:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  // Real-time filtering engine
  const filteredRequests = requests.filter(req => {
    const matchCategory = filters.category === "All categories" || req.category === filters.category;
    const matchUrgency = filters.urgency === "All urgency levels" || req.urgency === filters.urgency;
    
    // Using optional chaining (?.) just in case your backend doesn't populate creator/location yet
    const locationStr = req.creator?.location || req.location || "";
    const matchLocation = !filters.location || locationStr.toLowerCase().includes(filters.location.toLowerCase());
    
    // Ensure tags exist before filtering
    const tagsArray = req.tags || [];
    const matchSkills = !filters.skills || tagsArray.some(tag => 
      tag.toLowerCase().includes(filters.skills.toLowerCase())
    );

    return matchCategory && matchUrgency && matchLocation && matchSkills;
  });

  const getUrgencyColor = (urgency) => {
    if (urgency === 'High') return 'bg-red-50 text-red-600 border-red-100';
    if (urgency === 'Medium') return 'bg-yellow-50 text-yellow-700 border-yellow-100';
    return 'bg-brand-tagBg text-brand-tagText border-transparent';
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      
      {/* Dark Header Section */}
      <div className="bg-brand-dark rounded-3xl p-10 mb-8 text-white shadow-sm flex flex-col justify-center">
        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">Explore / Feed</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          Browse help requests with filterable community context.
        </h1>
        <p className="text-gray-400 text-lg">
          Filter by category, urgency, skills, and location to surface the best matches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Sidebar: Filters */}
        <div className="lg:col-span-1">
          <div className="bg-brand-card rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-6">
            <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-3">Filters</p>
            <h2 className="text-3xl font-bold tracking-tight mb-8">Refine the feed</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Category</label>
                <select 
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal appearance-none text-gray-700 shadow-sm"
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                >
                  <option>All categories</option>
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Career</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Urgency</label>
                <select 
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal appearance-none text-gray-700 shadow-sm"
                  value={filters.urgency}
                  onChange={(e) => setFilters({...filters, urgency: e.target.value})}
                >
                  <option>All urgency levels</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Skills</label>
                <input 
                  type="text" placeholder="React, Figma..."
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-700 shadow-sm"
                  value={filters.skills}
                  onChange={(e) => setFilters({...filters, skills: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Location</label>
                <input 
                  type="text" placeholder="Karachi, Lahore..."
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-700 shadow-sm"
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Feed */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          {loading ? (
            <div className="text-center p-10 text-gray-500 font-bold bg-white rounded-3xl border border-gray-100">
              Loading live requests...
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium">No requests match your current filters.</p>
              <button 
                onClick={() => setFilters({category: "All categories", urgency: "All urgency levels", skills: "", location: ""})}
                className="mt-4 text-brand-teal font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div key={req._id} className="bg-brand-card rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                
                {/* Top Tags */}
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-brand-tagBg text-brand-tagText text-xs font-semibold rounded-full border border-transparent">
                    {req.category || "Community"}
                  </span>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getUrgencyColor(req.urgency)}`}>
                    {req.urgency || "Low"}
                  </span>
                  {req.status && req.status !== 'Open' && (
                    <span className="px-3 py-1 bg-brand-tagBg text-brand-tagText text-xs font-semibold rounded-full border border-transparent">
                      {req.status}
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{req.title}</h3>
                <p className="text-gray-500 mb-5 text-sm leading-relaxed">{req.description}</p>

                {/* Skill Pill Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {(req.tags || []).map((tag, index) => (
                    <span key={index} className="px-3 py-1.5 bg-brand-tagBg/50 text-brand-tagText text-xs font-medium rounded-full border border-brand-tagBg">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer: User Details & Action */}
                <div className="flex justify-between items-center pt-5 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900 text-sm">{req.creator?.name || "Community Member"}</span>
                    <span className="text-gray-500 text-xs mt-0.5">
                      {req.creator?.location || "Remote"} • {req.helpers?.length || 0} helper(s) interested
                    </span>
                  </div>
                  
                  <Link to={`/request/${req._id}`} className="px-6 py-2.5 bg-white border border-gray-200 text-gray-900 text-sm font-semibold rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                    Open details
                  </Link>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Explore;