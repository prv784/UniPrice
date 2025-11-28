import React from 'react';
import { CheckCircle, XCircle, Download, Clock, BarChart3 } from 'lucide-react';

const ResultsPanel = ({ results, onDownload, loading }) => {
  if (!results) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <BarChart3 className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <p className="text-gray-500">Processing results will appear here</p>
        <p className="text-sm text-gray-400 mt-1">
          Run de-duplication to see results
        </p>
      </div>
    );
  }

  const {
    originalCount,
    duplicateCount,
    uniqueCount,
    processingTime,
    duplicates = [],
    uniqueItems = [],
  } = results;

  const duplicatePercentage = ((duplicateCount / originalCount) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Original Records</p>
              <p className="text-2xl font-bold text-gray-900">{originalCount}</p>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Duplicates Found</p>
              <p className="text-2xl font-bold text-red-600">{duplicateCount}</p>
            </div>
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-1">{duplicatePercentage}% of total</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Unique Records</p>
              <p className="text-2xl font-bold text-green-600">{uniqueCount}</p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Processing Time</p>
              <p className="text-2xl font-bold text-gray-900">{processingTime}</p>
            </div>
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={() => onDownload('csv')}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          <span>Download Results (CSV)</span>
        </button>
        
        <button
          onClick={() => onDownload('json')}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          <span>Download Results (JSON)</span>
        </button>
      </div>

      {/* Duplicates List */}
      {duplicates.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Duplicate Entries ({duplicates.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    PL Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Duplicate Of
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {duplicates.slice(0, 10).map((duplicate, index) => (
                  <tr key={index} className="hover:bg-red-50">
                    <td className="px-6 py-4 text-sm font-medium text-red-600">
                      {duplicate.plNumber}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      Record #{duplicate.duplicateOf + 1}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {JSON.stringify(duplicate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {duplicates.length > 10 && (
            <div className="p-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                Showing first 10 of {duplicates.length} duplicates
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultsPanel;