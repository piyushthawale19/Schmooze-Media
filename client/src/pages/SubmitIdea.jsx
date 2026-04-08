import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';

// Submit new startup idea and trigger AI analysis with loading state
const SubmitIdea = () => {
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/ideas`, formData);
      navigate(`/ideas/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze idea. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 min-h-screen bg-gray-50 p-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-bold text-navy mb-8">Validate New Startup Idea</h1>
          
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="p-4 text-sm text-red-600 bg-red-50 rounded-lg">{error}</div>}
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Idea Title</label>
                <input 
                  type="text" required maxLength="100"
                  placeholder="e.g. Uber for Pet Grooming"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo/20 focus:border-indigo outline-none transition-all"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Detailed Description</label>
                <textarea 
                  required rows="6"
                  placeholder="Describe the problem, your solution, and how it works..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo/20 focus:border-indigo outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" disabled={loading}
                  className="w-full h-12 flex items-center justify-center space-x-2 bg-indigo text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-md disabled:bg-indigo/50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>AI is analyzing your idea...</span>
                    </>
                  ) : (
                    <span>Generate Validation Report</span>
                  )}
                </button>
                <p className="text-center text-xs text-slate-400 mt-4 italic">
                  Analysis usually takes 10-20 seconds. Please do not close the window.
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SubmitIdea;
