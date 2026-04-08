import React from 'react';
import { Link } from 'react-router-dom';

// Display startup idea summary in a card layout
const IdeaCard = ({ idea }) => {
  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'high': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Link to={`/ideas/${idea._id}`} className="block bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-semibold text-lg text-navy line-clamp-1">{idea.title}</h3>
        <span className={`px-2 py-1 rounded-md text-xs font-semibold uppercase ${getRiskColor(idea.aiReport?.risk_level)}`}>
          {idea.aiReport?.risk_level || 'Pending'}
        </span>
      </div>
      <p className="text-slate-600 text-sm line-clamp-2 mb-4">{idea.description}</p>
      <div className="flex justify-between items-center pt-4 border-t border-gray-50">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400">Profitability</span>
          <span className="font-bold text-indigo">{idea.aiReport?.profitability_score}/100</span>
        </div>
        <span className="text-xs text-slate-400">{new Date(idea.createdAt).toLocaleDateString()}</span>
      </div>
    </Link>
  );
};

export default IdeaCard;
