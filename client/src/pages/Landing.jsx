// client/src/pages/Landing.jsx
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-brand-cream font-sans">
      
      {/* Simple Public Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-teal text-white rounded-md flex items-center justify-center font-bold">H</div>
          <span className="font-bold text-xl tracking-tight text-brand-text">HelpHub AI</span>
        </div>
        <div className="flex gap-6 items-center">
          <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-brand-text">Log in</Link>
          <Link to="/register" className="px-5 py-2.5 bg-brand-teal text-white text-sm font-bold rounded-full hover:bg-brand-tealHover transition-colors shadow-sm">
            Join the platform
          </Link>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Hero Copy & Stats */}
          <div className="pt-8">
            <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-4">
              SMIT Grand Coding Night 2026
            </p>
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-brand-text leading-[1.1] mb-6">
              Find help faster.<br/>Become help that matters.
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
              HelpHub AI is a community-powered support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-16">
              <Link to="/register" className="px-8 py-3.5 bg-brand-teal text-white font-bold rounded-full hover:bg-brand-tealHover transition-colors shadow-sm">
                Open product demo
              </Link>
              <Link to="/login" className="px-8 py-3.5 bg-white text-brand-text border border-gray-200 font-bold rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                Post a request
              </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Members</p>
                <p className="text-4xl font-extrabold text-brand-text mb-2">384+</p>
                <p className="text-sm text-gray-500 leading-relaxed">Students, mentors, and helpers in the loop.</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Requests</p>
                <p className="text-4xl font-extrabold text-brand-text mb-2">72+</p>
                <p className="text-sm text-gray-500 leading-relaxed">Support posts shared across learning journeys.</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Solved</p>
                <p className="text-4xl font-extrabold text-brand-text mb-2">69+</p>
                <p className="text-sm text-gray-500 leading-relaxed">Problems resolved through fast community action.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Ecosystem Card */}
          <div className="bg-brand-dark p-10 md:p-14 rounded-[2.5rem] shadow-xl relative overflow-hidden">
             {/* Decorative glow */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
             
             <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4 relative z-10">Live Product Feel</p>
             <h2 className="text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight relative z-10">
               More than a form.<br/>More like an ecosystem.
             </h2>
             <p className="text-gray-300 text-lg mb-10 leading-relaxed relative z-10">
               A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard momentum built directly in the MERN stack.
             </p>

             {/* Feature Cards inside the dark panel */}
             <div className="space-y-4 relative z-10">
               <div className="bg-white rounded-3xl p-6">
                 <h3 className="font-bold text-gray-900 text-lg mb-2">AI request intelligence</h3>
                 <p className="text-gray-600 text-sm">Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.</p>
               </div>
               <div className="bg-white rounded-3xl p-6">
                 <h3 className="font-bold text-gray-900 text-lg mb-2">Community trust graph</h3>
                 <p className="text-gray-600 text-sm">Badges, helper rankings, trust score boosts, and visible contribution history.</p>
               </div>
             </div>
          </div>

        </div>
      </main>

    </div>
  );
};

export default Landing;