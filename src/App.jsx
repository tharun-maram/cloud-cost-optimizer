import React, { useState, useEffect } from 'react';
import { LayoutDashboard, TrendingDown, Zap, ShieldAlert, Leaf, CheckCircle, Users } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { fetchCloudData } from './api'; // Import our simulation layer

const App = () => {
  const [loading, setLoading] = useState(true);
  const [cloudData, setCloudData] = useState(null);

  // Load our simulated "Enterprise API" data
  useEffect(() => {
    const getData = async () => {
      const result = await fetchCloudData();
      setCloudData(result);
      setLoading(false);
    };
    getData();
  }, []);

  if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-blue-400">Loading Enterprise Insights...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            CloudScale Optimizer <span className="text-xs font-mono px-2 py-1 border border-blue-500/30 rounded text-blue-400 ml-2">v1.0-Sim</span>
          </h1>
          <p className="text-slate-400">FinOps Financial Observability Platform</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <p className="text-xs text-slate-500 uppercase font-bold">Total Potential Savings</p>
          <p className="text-2xl font-bold text-emerald-400">${cloudData.summary.potentialSavings.toLocaleString()}</p>
        </div>
      </header>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-slate-500 text-sm">Monthly Spend</p>
          <p className="text-3xl font-bold">${cloudData.summary.totalSpend.toLocaleString()}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-slate-500 text-sm">Efficiency Score</p>
          <p className="text-3xl font-bold text-blue-400">{cloudData.summary.efficiencyScore}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-slate-500 text-sm">Waste Ratio</p>
          <p className="text-3xl font-bold text-amber-500">24.1%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <p className="text-slate-500 text-sm">CO2 Impact</p>
          <p className="text-3xl font-bold text-emerald-500">{cloudData.summary.carbonSaved}t</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cost Attribution (New Feature!) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Users size={18} className="text-blue-400" /> Cost Attribution by Team
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={cloudData.attribution} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="spend">
                  {cloudData.attribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {cloudData.attribution.map((team) => (
              <div key={team.team} className="flex justify-between items-center text-sm">
                <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{backgroundColor: team.color}}/> {team.team}</span>
                <span className="font-bold">${team.spend.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Forecast Chart */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-6">Financial Forecast (Next 90 Days)</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[ {m:'Jan', c:4000}, {m:'Feb', c:4500}, {m:'Mar', c:5200}, {m:'Apr', c:4800}, {m:'May', c:4200} ]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="m" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '#1e293b' }} />
                        <Area type="monotone" dataKey="c" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={3} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};

export default App;