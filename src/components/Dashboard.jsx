import React from 'react';
import { Users, Database, Shield, TrendingUp, Download, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const stats = [
    {
      title: 'Datasets Generated',
      value: '12,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: Database,
    },
    {
      title: 'Compliance Score',
      value: '99.8%',
      change: '+0.3%',
      changeType: 'positive',
      icon: Shield,
    },
    {
      title: 'Active Users',
      value: '1,234',
      change: '+5.2%',
      changeType: 'positive',
      icon: Users,
    },
    {
      title: 'Data Privacy Level',
      value: 'High',
      change: 'Stable',
      changeType: 'neutral',
      icon: AlertCircle,
    },
  ];

  const usageData = [
    { name: 'Jan', healthcare: 400, finance: 240 },
    { name: 'Feb', healthcare: 300, finance: 139 },
    { name: 'Mar', healthcare: 200, finance: 980 },
    { name: 'Apr', healthcare: 278, finance: 390 },
    { name: 'May', healthcare: 189, finance: 480 },
    { name: 'Jun', healthcare: 239, finance: 380 },
  ];

  const complianceData = [
    { name: 'HIPAA', value: 98, color: '#8b5cf6' },
    { name: 'GDPR', value: 99, color: '#3b82f6' },
    { name: 'SOX', value: 97, color: '#10b981' },
    { name: 'PCI DSS', value: 95, color: '#f59e0b' },
  ];

  const pieData = [
    { name: 'Healthcare', value: 60, color: '#8b5cf6' },
    { name: 'Finance', value: 30, color: '#3b82f6' },
    { name: 'Other', value: 10, color: '#10b981' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome to SynthSecure</h2>
            <p className="text-purple-100 text-lg mb-6">
              Generate compliant synthetic data for your AI/ML models while maintaining privacy and regulatory compliance.
            </p>
            <div className="flex space-x-4">
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-2 rounded-lg font-medium transition-all">
                Generate Data
              </button>
              <button className="border border-white/30 hover:bg-white/10 backdrop-blur-sm px-6 py-2 rounded-lg font-medium transition-all">
                View Reports
              </button>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-sm text-purple-100 mb-1">System Status</div>
              <div className="text-2xl font-bold">Operational</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:shadow-lg transition-all animate-slide-up">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 
                  stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Usage Trends */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Usage Trends</h3>
            <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
              View Details
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Bar dataKey="healthcare" fill="#8b5cf6" radius={4} />
              <Bar dataKey="finance" fill="#3b82f6" radius={4} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Healthcare</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Finance</span>
            </div>
          </div>
        </div>

        {/* Compliance Scores */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Compliance Scores</h3>
            <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
              Full Report
            </button>
          </div>
          <div className="space-y-4">
            {complianceData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${item.value}%`,
                        backgroundColor: item.color 
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-10">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Distribution */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Data Distribution by Industry</h3>
          <button className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700 font-medium">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="w-full lg:w-1/2">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full lg:w-1/2 space-y-4">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="font-medium text-gray-700">{item.name}</span>
                </div>
                <span className="text-lg font-bold text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;