import { useState, useEffect } from "react";
import API from "../utils/api";

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const { data } = await API.get("/auth/leaderboard");
        setLeaders(data);
      } catch (err) {
        console.error("Leaderboard fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaders();
  }, []);

  const getRankBadge = (index) => {
    if (index === 0) return "bg-yellow-100 text-yellow-700 border-yellow-200"; 
    if (index === 1) return "bg-gray-100 text-gray-700 border-gray-200";   
    if (index === 2) return "bg-orange-50 text-orange-700 border-orange-200"; 
    return "bg-white text-gray-400 border-gray-100";
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <div className="bg-brand-dark rounded-[2rem] p-10 md:p-14 mb-8 text-white shadow-sm">
        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">Community Ranking</p>
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 leading-tight text-white">Top Helpers</h1>
        <p className="text-gray-400 text-lg">Recognizing community members based on impact and trust.</p>
      </div>

      <div className="bg-brand-card rounded-[2rem] p-8 border border-gray-100 shadow-sm">
        {loading ? (
          <div className="text-center py-20 font-bold text-gray-400 italic">Syncing community data...</div>
        ) : (
          <div className="space-y-4">
            {leaders.map((user, index) => (
              <div key={user._id} className={`bg-white p-6 rounded-2xl border ${index < 3 ? 'border-brand-teal/30 shadow-md' : 'border-gray-100'} flex flex-col md:flex-row items-center justify-between gap-6`}>
                <div className="flex items-center gap-5">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 ${getRankBadge(index)}`}>
                    #{index + 1}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-brand-teal text-white font-bold flex items-center justify-center shadow-sm uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-none mb-1">{user.name}</h3>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{user.location || "Community Member"}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 flex-grow justify-center">
                  {(user.badges || ["Newcomer"]).map((badge, i) => (
                    <span key={i} className="px-3 py-1 bg-brand-tagBg text-brand-tagText text-[10px] font-black uppercase rounded-full">
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Impact</p>
                    <p className="font-black text-gray-900 text-xl">{user.contributions || 0}</p>
                  </div>
                  <div className="bg-brand-tagBg text-brand-tagText px-5 py-3 rounded-2xl text-center border border-brand-teal/10 min-w-[80px]">
                    <span className="text-[10px] font-bold uppercase block mb-1">Trust</span>
                    <span className="text-lg font-black">{user.trustScore || 100}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default Leaderboard;