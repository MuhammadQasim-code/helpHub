import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let userRole = "";

  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));
    userRole = payload.role;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="font-bold text-xl text-brand-text flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-teal rounded-lg flex items-center justify-center text-white text-sm">H</div>
          Helplytics
        </Link>
        
        <div className="hidden md:flex gap-6 text-sm font-semibold text-gray-500">
          <Link to="/explore" className="hover:text-brand-teal">Explore Feed</Link>
          
          {/* HIDE "Ask for Help" for "Can Help" users */}
          {(userRole === "Need Help" || userRole === "Both") && (
            <Link to="/create" className="hover:text-brand-teal">Ask for Help</Link>
          )}
          
          <Link to="/leaderboard" className="hover:text-brand-teal">Leaderboard</Link>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <Link to="/notifications" className="text-gray-400 hover:text-brand-teal relative">
          🔔 <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </Link>
        <Link to="/messages" className="text-gray-400 hover:text-brand-teal">✉️</Link>
        <Link to="/profile" className="w-10 h-10 bg-brand-tagBg rounded-full flex items-center justify-center text-brand-tagText font-bold border border-brand-teal/20">
          U
        </Link>
        <button onClick={handleLogout} className="text-xs font-bold text-gray-400 hover:text-red-500 uppercase">Logout</button>
      </div>
    </nav>
  );
};
export default Navbar;