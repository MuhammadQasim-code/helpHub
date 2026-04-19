import { useState, useEffect } from "react";
import API from "../utils/api";

const Profile = () => {
  const [user, setUser] = useState({
    name: "", 
    location: "", 
    role: "", 
    trustScore: 100, 
    contributions: 0, 
    skills: "", 
    interests: "", 
    badges: []
  });
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/auth/profile");
        // Convert arrays to comma-separated strings for the inputs
        setUser({
          ...data,
          skills: data.skills && Array.isArray(data.skills) ? data.skills.join(", ") : "",
          interests: data.interests && Array.isArray(data.interests) ? data.interests.join(", ") : "",
          badges: data.badges || ["Newcomer"], // Default badge if none
          trustScore: data.trustScore || 100,
          contributions: data.contributions || 0
        });
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // Send comma-separated strings back as arrays
      const payload = {
        ...user,
        skills: user.skills ? user.skills.split(',').map(s => s.trim()).filter(s => s) : [],
        interests: user.interests ? user.interests.split(',').map(i => i.trim()).filter(i => i) : []
      };
      
      // Assuming your backend uses /auth/profile or /auth/onboarding to update
      await API.put("/auth/profile", payload);
      alert("Profile saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save profile. Check console for details.");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return <div className="p-20 text-center font-bold text-gray-500">Loading profile...</div>;

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      
      {/* Dark Header Block */}
      <div className="bg-brand-dark rounded-[2rem] p-10 md:p-14 mb-8 text-white shadow-sm">
        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">Profile</p>
        <h1 className="text-5xl font-extrabold tracking-tight mb-2 leading-tight">
          {user.name || "Community Member"}
        </h1>
        <p className="text-gray-400 text-lg">
          {user.role || "Member"} • {user.location || "Location not set"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Public Profile & Reputation */}
        <div className="bg-brand-card rounded-[2rem] p-10 border border-gray-100 shadow-sm flex flex-col">
          <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-4">Public Profile</p>
          <h2 className="text-3xl font-extrabold tracking-tight mb-8 text-brand-text">Skills and reputation</h2>
          
          <div className="space-y-6 flex-grow">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="text-gray-600 text-sm">Trust score</span>
              <span className="font-bold text-gray-900">{user.trustScore}%</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
              <span className="text-gray-600 text-sm">Contributions</span>
              <span className="font-bold text-gray-900">{user.contributions}</span>
            </div>
            
            <div className="pt-2">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {user.skills ? user.skills.split(',').map((skill, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-brand-tagBg/60 text-brand-tagText text-sm font-semibold rounded-full border border-brand-tagBg">
                    {skill.trim()}
                  </span>
                )) : <span className="text-sm text-gray-400">No skills added yet.</span>}
              </div>
            </div>

            <div className="pt-2">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Badges</h3>
              <div className="flex flex-wrap gap-2">
                {(user.badges || []).map((badge, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-brand-tagBg text-brand-tagText text-sm font-semibold rounded-full border border-transparent">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Profile Form */}
        <div className="bg-brand-card rounded-[2rem] p-10 border border-gray-100 shadow-sm">
          <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-4">Edit Profile</p>
          <h2 className="text-3xl font-extrabold tracking-tight mb-8 text-brand-text">Update your identity</h2>
          
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 shadow-sm"
                  value={user.name} onChange={(e) => setUser({...user, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Location</label>
                <input 
                  type="text" 
                  className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 shadow-sm"
                  value={user.location} onChange={(e) => setUser({...user, location: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Skills (comma separated)</label>
              <input 
                type="text" 
                placeholder="React, Figma, Node.js..."
                className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 shadow-sm"
                value={user.skills} onChange={(e) => setUser({...user, skills: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Interests</label>
              <input 
                type="text" 
                placeholder="Hackathons, UI/UX, Community..."
                className="w-full bg-white border border-gray-200 rounded-xl p-3.5 outline-none focus:border-brand-teal text-gray-800 shadow-sm"
                value={user.interests} onChange={(e) => setUser({...user, interests: e.target.value})}
              />
            </div>

            <button type="submit" disabled={isSaving} className="w-full bg-brand-teal text-white py-4 rounded-full font-bold text-lg hover:bg-brand-tealHover transition-colors shadow-md mt-4 disabled:opacity-70">
              {isSaving ? "Saving..." : "Save profile"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;