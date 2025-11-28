import React from 'react';
import { Settings, PlayCircle, RefreshCw } from 'lucide-react';

const Dashboard = ({ 
  children, 
  onProcess, 
  onReset, 
  processing, 
  hasData, 
  hasResults,
  processingOptions,
  onOptionsChange 
}) => {
  const [showOptions, setShowOptions] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">U</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">UniPrice</h1>
                <p className="text-sm text-gray-500">De-duplication of Price List Numbers</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {hasData && (
                <button
                  onClick={onReset}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Reset</span>
                </button>
              )}
              
              <button
                onClick={() => setShowOptions(!showOptions)}
                className="flex items-center space-x-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Settings className="h-4 w-4" />
                <span>Options</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Processing Options Panel */}
      {showOptions && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="exactMatch"
                  checked={processingOptions.exactMatch}
                  onChange={(e) => onOptionsChange('exactMatch', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="exactMatch" className="text-sm text-gray-700">
                  Exact Match Only
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="ignoreCase"
                  checked={processingOptions.ignoreCase}
                  onChange={(e) => onOptionsChange('ignoreCase', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="ignoreCase" className="text-sm text-gray-700">
                  Ignore Case
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="ignoreSpaces"
                  checked={processingOptions.ignoreSpaces}
                  onChange={(e) => onOptionsChange('ignoreSpaces', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="ignoreSpaces" className="text-sm text-gray-700">
                  Ignore Spaces
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="ignoreSpecialChars"
                  checked={processingOptions.ignoreSpecialChars}
                  onChange={(e) => onOptionsChange('ignoreSpecialChars', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="ignoreSpecialChars" className="text-sm text-gray-700">
                  Ignore Special Characters
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Bar */}
        {hasData && !hasResults && (
          <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Ready to Process
                </h2>
                <p className="text-sm text-gray-600">
                  Configure processing options and run de-duplication
                </p>
              </div>
              <button
                onClick={onProcess}
                disabled={processing}
                className="flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
              >
                {processing ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <PlayCircle className="h-5 w-5" />
                    <span>Run De-duplication</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>UniPrice - De-duplication of Price List Numbers</p>
            <p className="mt-1">Since November 2025 • Full-stack Web Application</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;