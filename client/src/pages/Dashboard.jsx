import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";

const Dashboard = () => {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [recentOpp, setRecentOpp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          setUserName(payload.name || "User");
          setUserRole(payload.role || "Both");

          // Logic for Helpers: Fetch real community requests
          if (payload.role !== "Need Help") {
            const { data } = await API.get("/requests");
            // Find an open request that isn't the current user's own
            const match = data.find(req => req.status === "Open" && req.creator !== payload.id);
            setRecentOpp(match);
          }
        }
      } catch (e) {
        console.error("Dashboard Sync Error", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const isHelper = userRole === "Can Help" || userRole === "Both";
  const isRequester = userRole === "Need Help" || userRole === "Both";

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <div className="mb-10">
        <h1 className="text-5xl font-extrabold tracking-tight mb-2 text-brand-text">
          Welcome back, {userName}.
        </h1>
        <p className="text-gray-400 text-lg font-medium italic">
          Account Status: <span className="text-brand-teal">{userRole} Profile</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-brand-card p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-center">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2 block">Account Tier</span>
          <span className="text-2xl font-black text-brand-text">VERIFIED HELPER</span>
        </div>
        
        <div className="bg-brand-card p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-center">
          <span className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2 block">
            {isHelper ? "Total Impact" : "Active Needs"}
          </span>
          <span className="text-5xl font-black text-brand-text">
            {isHelper ? "12" : "1"}
          </span>
        </div>
        
        <div className="bg-brand-dark p-8 rounded-[2.5rem] shadow-sm text-white relative overflow-hidden flex flex-col justify-center">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-2 block relative z-10">AI Center Insight</span>
          <p className="text-lg font-bold leading-tight relative z-10 text-gray-200">
            {isHelper ? "New skills matched in your local area." : "Request rewrite suggested for better clarity."}
          </p>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-brand-teal rounded-full blur-[60px] opacity-20"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-black mb-5 text-brand-text tracking-tighter uppercase">
            {isHelper ? "Matched Opportunities" : "Your Posted Requests"}
          </h3>
          <div className="bg-brand-card rounded-[2.5rem] border border-gray-100 p-10 shadow-sm min-h-[300px] flex items-center justify-center">
            {loading ? <p className="font-bold text-gray-400 animate-pulse uppercase">Syncing community pulse...</p> : isHelper ? (
              recentOpp ? (
                <div className="text-left w-full">
                  <span className="px-3 py-1 bg-brand-tagBg text-brand-tagText text-[10px] font-black uppercase rounded-full mb-4 inline-block tracking-widest">
                    {recentOpp.category}
                  </span>
                  <h4 className="font-black text-3xl mb-3 text-brand-text tracking-tight leading-none">{recentOpp.title}</h4>
                  <p className="text-gray-500 text-lg mb-8 line-clamp-2 leading-relaxed">{recentOpp.description}</p>
                  <Link to={`/request/${recentOpp._id}`} className="inline-block px-10 py-4 bg-brand-teal text-white font-bold rounded-full hover:bg-brand-tealHover shadow-xl transition-all transform hover:scale-105 active:scale-95">
                    Offer Support Now
                  </Link>
                </div>
              ) : <p className="text-gray-400 font-bold italic">Scanning the network for new help requests...</p>
            ) : (
              <div className="text-center">
                <p className="text-gray-500 text-lg mb-8 italic">Your request queue is empty. Ready to solve a challenge?</p>
                <Link to="/create" className="inline-block px-10 py-4 bg-brand-teal text-white font-bold rounded-full hover:bg-brand-tealHover shadow-lg">
                  Ask the Community
                </Link>
              </div>
            )}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-black mb-5 text-brand-text tracking-tighter uppercase">Shortcuts</h3>
          <div className="bg-brand-card rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            {isRequester && (
              <Link to="/create" className="p-8 border-b border-gray-100 hover:bg-gray-50 flex justify-between group transition-colors">
                <span className="font-bold text-brand-text text-lg">Ask for Help</span>
                <span className="group-hover:translate-x-2 transition-transform font-bold text-brand-teal">→</span>
              </Link>
            )}
            <Link to="/explore" className="p-8 border-b border-gray-100 hover:bg-gray-50 flex justify-between group transition-colors">
              <span className="font-bold text-brand-text text-lg">Explore Feed</span>
              <span className="group-hover:translate-x-2 transition-transform font-bold text-brand-teal">→</span>
            </Link>
            <Link to="/profile" className="p-8 hover:bg-gray-50 flex justify-between group transition-colors">
              <span className="font-bold text-brand-text text-lg">Profile</span>
              <span className="group-hover:translate-x-2 transition-transform font-bold text-brand-teal">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;