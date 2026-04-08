import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import IdeaCard from '../components/IdeaCard';

// Protected dashboard showing user's saved startup ideas and key metrics
const Dashboard = () => {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/ideas`);
        setIdeas(res.data);
      } catch (err) {
        console.error('Failed to fetch ideas');
      } finally {
        setLoading(false);
      }
    };
    fetchIdeas();
  }, []);

  const avgProfitability = ideas.length > 0 
    ? Math.round(ideas.reduce((acc, curr) => acc + (curr.aiReport?.profitability_score || 0), 0) / ideas.length) 
    : 0;

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-navy">My Startup Ideas</h1>
            <Link to="/submit" className="flex items-center space-x-2 bg-indigo text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
              <Plus size={20} />
              <span>New Idea</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-sm text-slate-400 font-medium">Total Ideas</p>
              <h2 className="text-3xl font-bold text-navy">{ideas.length}</h2>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-sm text-slate-400 font-medium">Avg Profitability</p>
              <h2 className="text-3xl font-bold text-indigo">{avgProfitability}%</h2>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-sm text-slate-400 font-medium">Reports Generated</p>
              <h2 className="text-3xl font-bold text-navy">{ideas.filter(i => i.aiReport).length}</h2>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">Loading ideas...</div>
          ) : ideas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ideas.map(idea => (
                <IdeaCard key={idea._id} idea={idea} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-gray-200">
              <h3 className="text-lg font-medium text-slate-900 mb-2">No ideas yet</h3>
              <p className="text-slate-500 mb-6">Start by submitting your first startup concept for AI analysis.</p>
              <Link to="/submit" className="inline-flex items-center text-indigo font-semibold hover:underline">
                Submit an idea &rarr;
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
