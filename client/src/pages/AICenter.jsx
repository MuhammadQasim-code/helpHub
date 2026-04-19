// client/src/pages/AICenter.jsx
import { useState } from "react";

const AICenter = () => {
  const insights = [
    {
      id: 1,
      title: "Need help",
      aiSummary: "Web Development request with high urgency. Best suited for members with relevant expertise.",
      category: "Web Development",
      urgency: "High"
    },
    {
      id: 2,
      title: "Need help making my portfolio responsive before demo day",
      aiSummary: "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.",
      category: "Web Development",
      urgency: "High"
    },
    {
      id: 3,
      title: "Looking for Figma feedback on a volunteer event poster",
      aiSummary: "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.",
      category: "Design",
      urgency: "Medium"
    },
    {
      id: 4,
      title: "Need mock interview support for internship applications",
      aiSummary: "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.",
      category: "Career",
      urgency: "Low"
    }
  ];

  const getUrgencyColor = (urgency) => {
    if (urgency === 'High') return 'bg-red-50 text-red-600 border-red-100';
    if (urgency === 'Medium') return 'bg-yellow-50 text-yellow-700 border-yellow-100';
    return 'bg-brand-tagBg text-brand-tagText border-transparent';
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      
      {/* Dark Header Block */}
      <div className="bg-brand-dark rounded-4xl p-10 md:p-14 mb-8 text-white shadow-sm">
        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">AI Center</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight max-w-4xl">
          See what the platform intelligence is noticing.
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.
        </p>
      </div>

      {/* Top Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Trend Pulse */}
        <div className="bg-brand-card p-8 rounded-4xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-3">Trend Pulse</span>
          <span className="text-4xl font-extrabold text-brand-text mb-3">Web Development</span>
          <p className="text-sm text-gray-600 leading-relaxed">Most common support area based on active community requests.</p>
        </div>
        
        {/* Urgency Watch */}
        <div className="bg-brand-card p-8 rounded-4xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-3">Urgency Watch</span>
          <span className="text-4xl font-extrabold text-brand-text mb-3">2</span>
          <p className="text-sm text-gray-600 leading-relaxed">Requests currently flagged high priority by the urgency detector.</p>
        </div>
        
        {/* Mentor Pool */}
        <div className="bg-brand-card p-8 rounded-4xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-3">Mentor Pool</span>
          <span className="text-4xl font-extrabold text-brand-text mb-3">2</span>
          <p className="text-sm text-gray-600 leading-relaxed">Trusted helpers with strong response history and contribution signals.</p>
        </div>

      </div>

      {/* Main Recommendations Feed */}
      <div className="bg-brand-card rounded- p-8 md:p-10 border border-gray-100 shadow-sm">
        <p className="text-xs font-bold tracking-widest text-brand-teal uppercase mb-4">AI Recommendations</p>
        <h2 className="text-3xl font-extrabold tracking-tight mb-8 text-brand-text">Requests needing attention</h2>
        
        <div className="space-y-4">
          {insights.map((insight) => (
            <div key={insight.id} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
              
              <h3 className="text-lg font-bold text-gray-900 mb-3">{insight.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                <span className="font-semibold text-gray-800">AI summary: </span> 
                {insight.aiSummary}
              </p>
              
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-brand-tagBg text-brand-tagText text-xs font-semibold rounded-full border border-transparent">
                  {insight.category}
                </span>
                <span className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${getUrgencyColor(insight.urgency)}`}>
                  {insight.urgency}
                </span>
              </div>
              
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default AICenter;