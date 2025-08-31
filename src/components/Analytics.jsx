import React, { useState } from 'react';
import { TrendingUp, Users, Database, Clock, Download, Filter, Calendar } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('usage');

  const usageData = [
    { date: '2024-01-14', healthcare: 120, finance: 80, other: 30 },
    { date: '2024-01-15', healthcare: 150, finance: 90, other: 40 },
    { date: '2024-01-16', healthcare: 180, finance: 110, other: 35 },
    { date: '2024-01-17', healthcare: 160, finance: 95, other: 45 },
    { date: '2024-01-18', healthcare: 200, finance: 120, other: 50 },
    { date: '2024-01-19', healthcare: 190, finance: 130, other: 55 },
    { date: '2024-01-20', healthcare: 220, finance: 140, other: 60 },
  ];

  const privacyScores = [
    { date: '2024-01-14', anonymization: 98.2, encryption: 99.5, compliance: 97.8 },
    { date: '2024-01-15', anonymization: 98.5, encryption: 99.3, compliance: 98.1 },
    { date: '2024-01-16', anonymization: 98.8, encryption: 99.7, compliance: 98.4 },
    { date: '2024-01-17', anonymization: 98.6, encryption: 99.4, compliance: 98.2 },
    { date: '2024-01-18', anonymization: 99.0, encryption: 99.8, compliance: 98.7 },
    { date: '2024-01-19', anonymization: 98.9, encryption: 99.6, compliance: 98.5 },
    { date: '2024-01-20', anonymization: 99.2, encryption: 99.9, compliance: 98.9 },
  ];

  const complianceBreakdown = [
    { name: 'HIPAA', value: 35, color: '#8b5cf6' },
    { name: 'GDPR', value: 30, color: '#3b82f6' },
    { name: 'SOX', value: 20, color: '#10b981' },
    { name: 'PCI DSS', value: 15, color: '#f59e0b' },
  ];

  const dataTypes = [
    { name: 'Patient Records', value: 40, color: '#8b5cf6' },
    { name: 'Financial Data', value: 30, color: '#3b82f6' },
    { name: 'Insurance Claims', value: 20, color: '#10b981' },
    { name: 'Transaction Data', value: 10, color: '#f59e0b' },
  ];

  const performanceMetrics = [
    { metric: 'Generation Speed', value: '1.2s', change: '-15%', trend: 'positive' },
    { metric: 'Data Quality Score', value: '98.7%', change: '+2.1%', trend: 'positive' },
    { metric: 'Privacy Preservation', value: '99.1%', change: '+0.5%', trend: 'positive' },
    { metric: 'Storage Efficiency', value: '87.3%', change: '+3.2%', trend: 'positive' },
  ];

  const recentGenerations = [
    { id: 1, dataset: 'Healthcare_2024_Q1', records: 10000, type: 'Healthcare', privacy: 'High', timestamp: '2024-01-20 14:30' },
    { id: 2, dataset: 'Financial_Transactions', records: 25000, type: 'Finance', privacy: 'High', timestamp: '2024-01-20 12:15' },
    { id: 3, dataset: 'Insurance_Claims_Q4', records: 5000, type: 'Insurance', privacy: 'Medium', timestamp: '2024-01-20 10:45' },
    { id: 4, dataset: 'Patient_Demographics', records: 15000, type: 'Healthcare', privacy: 'High', timestamp: '2024-01-19 16:20' },
    { id: 5, dataset: 'Credit_Card_Transactions', records: 50000, type: 'Finance', privacy: 'High', timestamp: '2024-01-19 14:10' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h2>
            <p className="text-gray-600">Monitor data generation performance and compliance metrics</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
            <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.metric}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <span className={`text-sm font-medium ${
                metric.trend === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.change}
              </span>
              <span className="text-sm text-gray-500 ml-1">from last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Usage Trends */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Data Generation Trends</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedMetric('usage')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  selectedMetric === 'usage'
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Usage
              </button>
              <button
                onClick={() => setSelectedMetric('privacy')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  selectedMetric === 'privacy'
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Privacy
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            {selectedMetric === 'usage' ? (
              <AreaChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Area type="monotone" dataKey="healthcare" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
                <Area type="monotone" dataKey="finance" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                <Area type="monotone" dataKey="other" stackId="1" stroke="#10b981" fill="#10b981" />
              </AreaChart>
            ) : (
              <LineChart data={privacyScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[95, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="anonymization" stroke="#8b5cf6" strokeWidth={2} />
                <Line type="monotone" dataKey="encryption" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="compliance" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Compliance Distribution */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Compliance Framework Usage</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={complianceBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {complianceBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {complianceBreakdown.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: item.color }}
                ></div>
                <div>
                  <span className="text-sm font-medium text-gray-700">{item.name}</span>
                  <span className="text-sm text-gray-500 ml-2">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Types and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Data Types */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Data Types Generated</h3>
          <div className="space-y-4">
            {dataTypes.map((type, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: type.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">{type.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${type.value * 2.5}%`,
                        backgroundColor: type.color 
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-8">{type.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Generations */}
        <div className="lg:col-span-3 bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Data Generations</h3>
            <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">Dataset</th>
                  <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">Records</th>
                  <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">Privacy</th>
                  <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentGenerations.slice(0, 4).map((generation) => (
                  <tr key={generation.id}>
                    <td className="py-3">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{generation.dataset}</p>
                        <p className="text-xs text-gray-500">{generation.type}</p>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-gray-900">
                      {generation.records.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        generation.privacy === 'High'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {generation.privacy}
                      </span>
                    </td>
                    <td className="py-3 text-xs text-gray-500">
                      {generation.timestamp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">System Health & Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-3">
              <Database className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="font-medium text-gray-900">System Status</h4>
            <p className="text-2xl font-bold text-green-600 mt-1">Operational</p>
            <p className="text-sm text-gray-500">99.9% uptime</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="font-medium text-gray-900">Avg. Response Time</h4>
            <p className="text-2xl font-bold text-blue-600 mt-1">1.2s</p>
            <p className="text-sm text-gray-500">-15% from last week</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-3">
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="font-medium text-gray-900">Active Users</h4>
            <p className="text-2xl font-bold text-purple-600 mt-1">1,234</p>
            <p className="text-sm text-gray-500">+5.2% growth</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;