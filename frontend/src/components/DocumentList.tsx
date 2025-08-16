import React from 'react';
import { api } from '../services/api';
import { TrashIcon, DocumentTextIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

interface Document {
  id: string;
  title: string;
  source: 'file' | 'url';
  url?: string;
  createdAt: string;
  wordCount: number;
  entitiesCount: number;
  relationsCount: number;
}

interface DocumentListProps {
  documents: Document[];
  onDelete: () => void;
}

const DocumentList: React.FC<DocumentListProps> = ({ documents, onDelete }) => {
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await api.deleteDocument(id);
        onDelete();
      } catch (error) {
        console.error('Error deleting document:', error);
      }
    }
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
        <p className="mt-2">No documents uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
      <table className="min-w-full divide-y divide-gray-300">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Document
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Source
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Stats
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Uploaded
            </th>
            <th className="relative px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {documents.map((doc) => (
            <tr key={doc.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {doc.source === 'file' ? (
                    <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-2" />
                  ) : (
                    <GlobeAltIcon className="h-5 w-5 text-gray-400 mr-2" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {doc.title}
                    </div>
                    {doc.url && (
                      <div className="text-xs text-gray-500 truncate max-w-xs">
                        {doc.url}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  doc.source === 'file' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {doc.source}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div>{doc.wordCount?.toLocaleString()} words</div>
                <div className="text-xs">
                  {doc.entitiesCount} entities, {doc.relationsCount} relations
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(doc.createdAt).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="text-red-600 hover:text-red-900"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentList;