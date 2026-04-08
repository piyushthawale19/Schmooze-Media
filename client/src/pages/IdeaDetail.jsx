import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShieldAlert, Target, Users, TrendingUp, Cpu, Table as TableIcon } from 'lucide-react';
import Sidebar from '../components/Sidebar';

// Robust detail page displaying the full AI-generated validation report
const IdeaDetail = () => {
  const { id } = useParams();
  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/ideas/${id}`);
        setIdea(res.data);
      } catch (err) {
        console.error('Failed to fetch idea details');
      } finally {
        setLoading(false);
      }
    };
    fetchIdea();
  }, [id]);

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading report...</div>;
  if (!idea) return <div className="p-8 text-center"><p>Idea not found.</p><Link to="/dashboard" className="text-indigo">Back to Dashboard</Link></div>;

  const { aiReport } = idea;

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 min-h-screen bg-gray-50 p-8">
        <div className="max-w-5xl mx-auto">
          <Link to="/dashboard" className="inline-flex items-center text-slate-500 hover:text-navy mb-6 transition-colors">
            <ArrowLeft size={18} className="mr-2" />
            <span>Dashboard</span>
          </Link>

          <header className="mb-10 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold text-navy mb-2">{idea.title}</h1>
              <p className="text-slate-600 max-w-2xl">{idea.description}</p>
            </div>
            <div className="text-right">
              <div className="bg-white px-6 py-4 rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Profitability Score</p>
                <p className="text-4xl font-black text-indigo">{aiReport.profitability_score}<span className="text-xl text-slate-300">/100</span></p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl"><ShieldAlert size={24} /></div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">Risk Level</p>
                <p className="font-bold text-lg">{aiReport.risk_level}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Users size={24} /></div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">Target Customer</p>
                <p className="font-bold text-lg line-clamp-1" title={aiReport.customer}>{aiReport.customer}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-xl"><TrendingUp size={24} /></div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">Market Segment</p>
                <p className="font-bold text-lg line-clamp-1" title={aiReport.market}>{aiReport.market}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <Target className="text-indigo" />
                <h2 className="text-xl font-bold text-navy">Problem Statement</h2>
              </div>
              <p className="text-slate-600 leading-relaxed italic">"{aiReport.problem}"</p>
            </section>

            <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <Cpu className="text-indigo" />
                <h2 className="text-xl font-bold text-navy">Suggested Tech Stack</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {aiReport.tech_stack?.map((tech, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <TableIcon className="text-indigo" />
              <h2 className="text-xl font-bold text-navy">Market Competitors</h2>
            </div>
            <div className="overflow-hidden border border-gray-100 rounded-xl">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Competitor</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">differentiation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {aiReport.competitor?.map((comp, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-navy">{comp.name || Object.keys(comp)[0]}</td>
                      <td className="px-6 py-4 text-slate-600">{comp.differentiation || Object.values(comp)[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-indigo-900 text-white p-10 rounded-3xl shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Strategic Justification</h2>
            <p className="text-indigo-100 leading-relaxed text-lg">
              {aiReport.justification}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default IdeaDetail;
