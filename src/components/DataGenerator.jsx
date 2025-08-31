import React, { useState } from 'react';
import { Play, Download, Settings, Users, CreditCard, FileText, Database, Shield, Check } from 'lucide-react';

const DataGenerator = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('healthcare');
  const [generationSettings, setGenerationSettings] = useState({
    recordCount: 1000,
    privacyLevel: 'high',
    format: 'json',
    includeMetadata: true,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState(null);

  const templates = [
    {
      id: 'healthcare',
      name: 'Healthcare Records',
      icon: Users,
      description: 'Patient records with demographics, diagnoses, and treatments',
      fields: ['Patient ID', 'Name', 'DOB', 'Diagnosis', 'Treatment', 'Insurance'],
      compliance: ['HIPAA', 'GDPR'],
    },
    {
      id: 'finance',
      name: 'Financial Transactions',
      icon: CreditCard,
      description: 'Transaction data with account details and payment information',
      fields: ['Account ID', 'Transaction Amount', 'Date', 'Merchant', 'Category'],
      compliance: ['PCI DSS', 'SOX', 'GDPR'],
    },
    {
      id: 'insurance',
      name: 'Insurance Claims',
      icon: FileText,
      description: 'Insurance claims with policy and claim details',
      fields: ['Policy ID', 'Claim Amount', 'Date Filed', 'Status', 'Adjuster'],
      compliance: ['HIPAA', 'SOX'],
    },
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate data generation
    setTimeout(() => {
      const sampleData = generateSampleData();
      setGeneratedData(sampleData);
      setIsGenerating(false);
    }, 2000);
  };

  const generateSampleData = () => {
    const template = templates.find(t => t.id === selectedTemplate);
    const data = [];
    
    for (let i = 0; i < Math.min(generationSettings.recordCount, 10); i++) {
      if (selectedTemplate === 'healthcare') {
        data.push({
          id: `PAT-${1000 + i}`,
          name: `Patient ${i + 1}`,
          age: Math.floor(Math.random() * 60) + 20,
          diagnosis: ['Hypertension', 'Diabetes', 'Anxiety', 'Migraine'][Math.floor(Math.random() * 4)],
          treatment: ['Medication', 'Therapy', 'Surgery', 'Monitoring'][Math.floor(Math.random() * 4)],
          status: ['Active', 'Discharged', 'Follow-up'][Math.floor(Math.random() * 3)],
        });
      } else if (selectedTemplate === 'finance') {
        data.push({
          id: `TXN-${1000 + i}`,
          amount: (Math.random() * 1000).toFixed(2),
          merchant: ['Amazon', 'Walmart', 'Target', 'Starbucks'][Math.floor(Math.random() * 4)],
          category: ['Shopping', 'Food', 'Transportation', 'Entertainment'][Math.floor(Math.random() * 4)],
          date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'Completed',
        });
      }
    }
    
    return data;
  };

  const handleDownload = () => {
    if (!generatedData) return;
    
    const dataStr = JSON.stringify(generatedData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `synthetic-${selectedTemplate}-data.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Synthetic Data Generator</h2>
        <p className="text-gray-600">Generate HIPAA/GDPR compliant synthetic data for AI/ML training and testing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Data Template</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template) => {
                const Icon = template.icon;
                return (
                  <div
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
                      selectedTemplate === template.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${
                        selectedTemplate === template.id ? 'bg-purple-500' : 'bg-gray-100'
                      }`}>
                        <Icon className={`h-5 w-5 ${
                          selectedTemplate === template.id ? 'text-white' : 'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{template.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {template.compliance.map((comp, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
                            >
                              <Shield className="h-3 w-3 mr-1" />
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Generation Settings */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generation Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Records
                </label>
                <select
                  value={generationSettings.recordCount}
                  onChange={(e) => setGenerationSettings(prev => ({ ...prev, recordCount: parseInt(e.target.value) }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value={100}>100 records</option>
                  <option value={500}>500 records</option>
                  <option value={1000}>1,000 records</option>
                  <option value={5000}>5,000 records</option>
                  <option value={10000}>10,000 records</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Privacy Level
                </label>
                <select
                  value={generationSettings.privacyLevel}
                  onChange={(e) => setGenerationSettings(prev => ({ ...prev, privacyLevel: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="high">High (Maximum anonymization)</option>
                  <option value="medium">Medium (Balanced utility/privacy)</option>
                  <option value="low">Low (Minimal anonymization)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Output Format
                </label>
                <select
                  value={generationSettings.format}
                  onChange={(e) => setGenerationSettings(prev => ({ ...prev, format: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="json">JSON</option>
                  <option value="csv">CSV</option>
                  <option value="parquet">Parquet</option>
                  <option value="xml">XML</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="metadata"
                  checked={generationSettings.includeMetadata}
                  onChange={(e) => setGenerationSettings(prev => ({ ...prev, includeMetadata: e.target.checked }))}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <label htmlFor="metadata" className="ml-2 text-sm text-gray-700">
                  Include generation metadata
                </label>
              </div>
            </div>

            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50"
              >
                <Play className="h-4 w-4" />
                <span>{isGenerating ? 'Generating...' : 'Generate Data'}</span>
              </button>
              
              {generatedData && (
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all"
                >
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Template Details */}
          {selectedTemplate && (
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Template Details</h3>
              {(() => {
                const template = templates.find(t => t.id === selectedTemplate);
                return (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Included Fields</h4>
                      <div className="space-y-2">
                        {template.fields.map((field, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm">
                            <Check className="h-4 w-4 text-green-500" />
                            <span className="text-gray-700">{field}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Compliance</h4>
                      <div className="space-y-1">
                        {template.compliance.map((comp, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm">
                            <Shield className="h-4 w-4 text-green-500" />
                            <span className="text-gray-700">{comp} compliant</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Generation Progress */}
          {isGenerating && (
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Generation Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Anonymizing data...</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full w-3/4 transition-all"></div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Records Generated</span>
                <span className="font-semibold">12,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Privacy Score</span>
                <span className="font-semibold text-green-600">98.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Compliance</span>
                <span className="font-semibold text-green-600">✓ Verified</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Data Preview */}
      {generatedData && (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Data Preview</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {Object.keys(generatedData[0] || {}).map((key) => (
                    <th key={key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {generatedData.slice(0, 5).map((row, index) => (
                  <tr key={index}>
                    {Object.values(row).map((value, valueIndex) => (
                      <td key={valueIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {generatedData.length > 5 && (
            <p className="text-sm text-gray-500 mt-4">
              Showing first 5 of {generatedData.length} records
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default DataGenerator;