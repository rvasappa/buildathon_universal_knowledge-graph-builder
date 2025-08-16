import React, { useState, useEffect } from 'react';
import GraphVisualization from './components/GraphVisualization';
import DocumentUpload from './components/DocumentUpload';
import QueryInterface from './components/QueryInterface';
import DocumentList from './components/DocumentList';
import { api } from './services/api';
import { DocumentIcon, ChartBarIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

function App() {
  const [activeTab, setActiveTab] = useState<'upload' | 'graph' | 'query'>('upload');
  const [graphData, setGraphData] = useState<any>(null);
  const [documents, setDocuments] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetchDocuments();
    fetchGraphStats();
  }, []);

  const fetchDocuments = async () => {
    try {
      const docs = await api.getDocuments();
      setDocuments(docs);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };

  const fetchGraphData = async () => {
    try {
      const data = await api.getGraph();
      setGraphData(data);
    } catch (error) {
      console.error('Error fetching graph:', error);
    }
  };

  const fetchGraphStats = async () => {
    try {
      const data = await api.getGraphStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleDocumentUpload = () => {
    fetchDocuments();
    fetchGraphStats();
    if (activeTab === 'graph') {
      fetchGraphData();
    }
  };

  useEffect(() => {
    if (activeTab === 'graph' && !graphData) {
      fetchGraphData();
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Knowledge Graph Builder</h1>
              <p className="text-sm text-gray-500 mt-1">Transform documents into interactive knowledge graphs</p>
            </div>
            {stats && (
              <div className="flex space-x-6 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.nodes}</div>
                  <div className="text-gray-500">Nodes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.edges}</div>
                  <div className="text-gray-500">Edges</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{documents.length}</div>
                  <div className="text-gray-500">Documents</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('upload')}
                className={`py-3 px-6 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'upload'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <DocumentIcon className="h-5 w-5" />
                <span>Documents</span>
              </button>
              <button
                onClick={() => setActiveTab('graph')}
                className={`py-3 px-6 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'graph'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <ChartBarIcon className="h-5 w-5" />
                <span>Graph Visualization</span>
              </button>
              <button
                onClick={() => setActiveTab('query')}
                className={`py-3 px-6 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'query'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <QuestionMarkCircleIcon className="h-5 w-5" />
                <span>Q&A Interface</span>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'upload' && (
              <div className="space-y-6">
                <DocumentUpload onUploadSuccess={handleDocumentUpload} />
                <DocumentList documents={documents} onDelete={fetchDocuments} />
              </div>
            )}
            {activeTab === 'graph' && (
              <GraphVisualization graphData={graphData} onRefresh={fetchGraphData} />
            )}
            {activeTab === 'query' && <QueryInterface />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;