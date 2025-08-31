import React, { useState } from 'react';
import { Shield, CheckCircle, AlertTriangle, FileText, Download, Settings, Clock, Users } from 'lucide-react';

const ComplianceCenter = () => {
  const [selectedFramework, setSelectedFramework] = useState('hipaa');

  const complianceFrameworks = [
    {
      id: 'hipaa',
      name: 'HIPAA',
      description: 'Health Insurance Portability and Accountability Act',
      score: 98.5,
      status: 'compliant',
      lastAudit: '2024-01-15',
      requirements: [
        { id: 1, title: 'Administrative Safeguards', status: 'compliant', description: 'Policies and procedures for data access' },
        { id: 2, title: 'Physical Safeguards', status: 'compliant', description: 'Physical protection of systems and equipment' },
        { id: 3, title: 'Technical Safeguards', status: 'warning', description: 'Technology controls for data access' },
        { id: 4, title: 'Data Minimization', status: 'compliant', description: 'Limiting data collection to necessary elements' },
        { id: 5, title: 'Encryption Standards', status: 'compliant', description: 'AES-256 encryption for data at rest and in transit' },
      ]
    },
    {
      id: 'gdpr',
      name: 'GDPR',
      description: 'General Data Protection Regulation',
      score: 99.2,
      status: 'compliant',
      lastAudit: '2024-01-10',
      requirements: [
        { id: 1, title: 'Lawful Basis', status: 'compliant', description: 'Legal justification for data processing' },
        { id: 2, title: 'Data Subject Rights', status: 'compliant', description: 'Right to access, rectify, and erase data' },
        { id: 3, title: 'Privacy by Design', status: 'compliant', description: 'Built-in privacy protections' },
        { id: 4, title: 'Data Protection Impact Assessment', status: 'compliant', description: 'Risk assessment for high-risk processing' },
        { id: 5, title: 'Cross-border Transfers', status: 'compliant', description: 'Adequate protection for international transfers' },
      ]
    },
    {
      id: 'sox',
      name: 'SOX',
      description: 'Sarbanes-Oxley Act',
      score: 97.1,
      status: 'compliant',
      lastAudit: '2024-01-05',
      requirements: [
        { id: 1, title: 'Internal Controls', status: 'compliant', description: 'Financial reporting controls and procedures' },
        { id: 2, title: 'Audit Trail', status: 'compliant', description: 'Complete record of data changes' },
        { id: 3, title: 'Access Controls', status: 'warning', description: 'Role-based access to financial data' },
        { id: 4, title: 'Data Integrity', status: 'compliant', description: 'Accuracy and completeness of financial data' },
        { id: 5, title: 'Retention Policies', status: 'compliant', description: 'Document and data retention requirements' },
      ]
    },
    {
      id: 'pci',
      name: 'PCI DSS',
      description: 'Payment Card Industry Data Security Standard',
      score: 95.8,
      status: 'warning',
      lastAudit: '2024-01-20',
      requirements: [
        { id: 1, title: 'Secure Network', status: 'compliant', description: 'Firewall and network security configuration' },
        { id: 2, title: 'Cardholder Data Protection', status: 'compliant', description: 'Encryption and masking of sensitive data' },
        { id: 3, title: 'Vulnerability Management', status: 'warning', description: 'Regular security updates and patches' },
        { id: 4, title: 'Access Control', status: 'compliant', description: 'Restricted access to cardholder data' },
        { id: 5, title: 'Monitoring and Testing', status: 'compliant', description: 'Regular security monitoring and testing' },
      ]
    }
  ];

  const auditLogs = [
    { id: 1, timestamp: '2024-01-20 14:30', user: 'System', action: 'Automated compliance check', status: 'success' },
    { id: 2, timestamp: '2024-01-20 10:15', user: 'admin@company.com', action: 'Generated HIPAA report', status: 'success' },
    { id: 3, timestamp: '2024-01-19 16:45', user: 'System', action: 'GDPR compliance validation', status: 'success' },
    { id: 4, timestamp: '2024-01-19 09:20', user: 'auditor@company.com', action: 'Manual compliance review', status: 'warning' },
    { id: 5, timestamp: '2024-01-18 11:30', user: 'System', action: 'Data anonymization process', status: 'success' },
  ];

  const currentFramework = complianceFrameworks.find(f => f.id === selectedFramework);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Compliance Center</h2>
        <p className="text-gray-600">Monitor and manage compliance across multiple regulatory frameworks</p>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {complianceFrameworks.map((framework) => (
          <div
            key={framework.id}
            onClick={() => setSelectedFramework(framework.id)}
            className={`cursor-pointer bg-white/80 backdrop-blur-sm rounded-xl p-6 border-2 transition-all hover:shadow-lg ${
              selectedFramework === framework.id
                ? 'border-purple-500 ring-2 ring-purple-200'
                : 'border-white/20 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">{framework.name}</h3>
              <div className={`p-2 rounded-lg ${
                framework.status === 'compliant' ? 'bg-green-100' : 'bg-yellow-100'
              }`}>
                {framework.status === 'compliant' ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                )}
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">{framework.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gray-900">{framework.score}%</span>
              <span className={`text-sm font-medium ${
                framework.status === 'compliant' ? 'text-green-600' : 'text-yellow-600'
              }`}>
                {framework.status === 'compliant' ? 'Compliant' : 'Needs Review'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Framework Details */}
        <div className="lg:col-span-2">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {currentFramework?.name} Requirements
              </h3>
              <div className="flex space-x-2">
                <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900">
                  <Download className="h-4 w-4" />
                  <span>Export Report</span>
                </button>
                <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900">
                  <Settings className="h-4 w-4" />
                  <span>Configure</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {currentFramework?.requirements.map((requirement) => (
                <div
                  key={requirement.id}
                  className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className={`p-2 rounded-lg flex-shrink-0 ${
                    requirement.status === 'compliant' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {requirement.status === 'compliant' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{requirement.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{requirement.description}</p>
                    <div className="flex items-center mt-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        requirement.status === 'compliant'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {requirement.status === 'compliant' ? 'Compliant' : 'Needs Review'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Compliance Score */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Score</h3>
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#8b5cf6"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${currentFramework?.score * 2.51} 251.2`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-xl font-bold text-gray-900">
                  {currentFramework?.score}%
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Compliance Score</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {auditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-start space-x-3">
                  <div className={`p-1 rounded-full flex-shrink-0 ${
                    log.status === 'success' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {log.status === 'success' ? (
                      <CheckCircle className="h-3 w-3 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-3 w-3 text-yellow-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 truncate">{log.action}</p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                      <Clock className="h-3 w-3" />
                      <span>{log.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <FileText className="h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Generate Report</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <Shield className="h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Run Audit</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <Users className="h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Manage Access</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Trail */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Audit Trail</h3>
          <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {log.user}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {log.action}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      log.status === 'success'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ComplianceCenter;