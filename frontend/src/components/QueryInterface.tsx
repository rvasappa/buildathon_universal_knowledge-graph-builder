import React, { useState } from 'react';
import { api } from '../services/api';
import { PaperAirplaneIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

interface QueryResult {
  question?: string;
  answer?: string;
  context?: any;
  records?: any[];
  summary?: any;
}

const QueryInterface: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'natural' | 'cypher'>('natural');
  const [question, setQuestion] = useState('');
  const [cypherQuery, setCypherQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sampleQuestions = [
    "What are the main topics in the knowledge graph?",
    "Show me all the people mentioned in the documents",
    "What organizations are mentioned?",
    "What are the relationships between entities?",
    "Find all connections to a specific topic"
  ];

  const sampleCyphers = [
    "MATCH (n) RETURN n LIMIT 25",
    "MATCH (n:PERSON) RETURN n.name",
    "MATCH (n)-[r]->(m) RETURN n, r, m LIMIT 50",
    "MATCH (n:Document) RETURN count(n) as documentCount",
    "MATCH path = shortestPath((a)-[*]-(b)) WHERE a.name = 'Node1' AND b.name = 'Node2' RETURN path"
  ];

  const handleNaturalQuery = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await api.askQuestion(question);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to process question');
    } finally {
      setLoading(false);
    }
  };

  const handleCypherQuery = async () => {
    if (!cypherQuery.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await api.executeCypher(cypherQuery);
      setResult(response);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to execute Cypher query');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex">
            <button
              onClick={() => setActiveMode('natural')}
              className={`py-2 px-4 border-b-2 font-medium text-sm ${
                activeMode === 'natural'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Natural Language
            </button>
            <button
              onClick={() => setActiveMode('cypher')}
              className={`py-2 px-4 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeMode === 'cypher'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <CodeBracketIcon className="h-4 w-4" />
              <span>Cypher Query</span>
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeMode === 'natural' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ask a question about your knowledge graph
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleNaturalQuery()}
                    placeholder="What would you like to know?"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    disabled={loading}
                  />
                  <button
                    onClick={handleNaturalQuery}
                    disabled={loading || !question.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <PaperAirplaneIcon className="h-5 w-5" />
                    <span>Ask</span>
                  </button>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Sample questions:</p>
                <div className="flex flex-wrap gap-2">
                  {sampleQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setQuestion(q)}
                      className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Cypher query
                </label>
                <textarea
                  value={cypherQuery}
                  onChange={(e) => setCypherQuery(e.target.value)}
                  placeholder="MATCH (n) RETURN n LIMIT 25"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                  disabled={loading}
                />
                <button
                  onClick={handleCypherQuery}
                  disabled={loading || !cypherQuery.trim()}
                  className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Execute Query
                </button>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Sample queries:</p>
                <div className="space-y-1">
                  {sampleCyphers.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCypherQuery(q)}
                      className="block text-left text-xs px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 font-mono w-full"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          {result.answer && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Answer</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{result.answer}</p>
              {result.context && (
                <div className="mt-4 text-sm text-gray-500">
                  <p>Based on {result.context.nodesUsed} nodes and {result.context.edgesUsed} relationships</p>
                </div>
              )}
            </div>
          )}

          {result.records && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Results ({result.records.length} records)</h3>
              <div className="overflow-x-auto">
                <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                  {JSON.stringify(result.records, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QueryInterface;