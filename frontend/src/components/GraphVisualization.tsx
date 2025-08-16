import React, { useState, useEffect, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { api } from '../services/api';
import { ArrowPathIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface GraphVisualizationProps {
  graphData: any;
  onRefresh: () => void;
}

const GraphVisualization: React.FC<GraphVisualizationProps> = ({ graphData, onRefresh }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const graphRef = useRef<any>();

  useEffect(() => {
    if (graphData) {
      const formattedData = {
        nodes: graphData.nodes.map((node: any) => ({
          id: node.id,
          name: node.label,
          type: node.type,
          val: node.type === 'Document' ? 10 : 5,
          color: getNodeColor(node.type)
        })),
        links: graphData.edges.map((edge: any) => ({
          source: edge.source,
          target: edge.target,
          label: edge.type,
          color: '#999'
        }))
      };
      setFilteredData(formattedData);
    }
  }, [graphData]);

  const getNodeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      Document: '#3B82F6',
      PERSON: '#10B981',
      LOCATION: '#F59E0B',
      ORGANIZATION: '#8B5CF6',
      TOPIC: '#EF4444',
      CONCEPT: '#6B7280',
      Entity: '#06B6D4'
    };
    return colors[type] || '#6B7280';
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setFilteredData(graphData);
      return;
    }

    try {
      const results = await api.searchGraph(searchQuery);
      const formattedData = {
        nodes: results.nodes.map((node: any) => ({
          id: node.id,
          name: node.label,
          type: node.type,
          val: node.type === 'Document' ? 10 : 5,
          color: getNodeColor(node.type)
        })),
        links: results.edges.map((edge: any) => ({
          source: edge.source,
          target: edge.target,
          label: edge.type,
          color: '#999'
        }))
      };
      setFilteredData(formattedData);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleNodeClick = (node: any) => {
    setSelectedNode(node);
    if (graphRef.current) {
      graphRef.current.centerAt(node.x, node.y, 1000);
      graphRef.current.zoom(2, 1000);
    }
  };

  if (!filteredData) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading graph data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search nodes..."
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center space-x-2"
        >
          <ArrowPathIcon className="h-5 w-5" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg p-2">
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span>Document</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Person</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>Location</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span>Organization</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Topic</span>
          </div>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden" style={{ height: '600px' }}>
        <ForceGraph2D
          ref={graphRef}
          graphData={filteredData}
          nodeLabel="name"
          nodeColor="color"
          nodeVal="val"
          linkLabel="label"
          linkDirectionalArrowLength={3.5}
          linkDirectionalArrowRelPos={1}
          onNodeClick={handleNodeClick}
          enableNodeDrag={true}
          enableZoomInteraction={true}
          backgroundColor="#f9fafb"
        />
      </div>

      {selectedNode && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900">Selected Node</h3>
          <div className="mt-2 text-sm text-gray-600">
            <p><span className="font-medium">Name:</span> {selectedNode.name}</p>
            <p><span className="font-medium">Type:</span> {selectedNode.type}</p>
            <p><span className="font-medium">ID:</span> {selectedNode.id}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphVisualization;