import React from 'react';
import Dashboard from './Components/Dashboard';
import FileUpload from './Components/FileUpload';
import PriceListTable from './Components/PriceListTable';
import ResultsPanel from './Components/ResultsPanel';
import { usePriceList } from './hooks/usePriceList';

function App() {
  const {
    priceLists,
    loading,
    error,
    results,
    uploadFile,
    manualDeduplicate,
    clearResults,
    reset,
  } = usePriceList();

  const [processingOptions, setProcessingOptions] = React.useState({
    exactMatch: false,
    ignoreCase: true,
    ignoreSpaces: true,
    ignoreSpecialChars: true,
  });

  const handleFileUpload = async (file) => {
    try {
      // Simulate file processing since we don't have actual backend
      const mockData = Array.from({ length: 100 }, (_, i) => ({
        plNumber: `PL${String(i % 50 + 1).padStart(5, '0')}`, // Create duplicates
        productName: `Product ${(i % 20) + 1}`,
        price: `$${(Math.random() * 1000).toFixed(2)}`,
        supplier: `Supplier ${(i % 10) + 1}`,
        dateAdded: new Date().toISOString().split('T')[0],
      }));
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Set mock data instead of actual API response
      priceLists.length = 0; // Clear existing data
      priceLists.push(...mockData);
      
    } catch (err) {
      console.error('Upload error:', err);
    }
  };

  const handleProcess = async () => {
    await manualDeduplicate(processingOptions);
  };

  const handleDownload = (format) => {
    // Simulate download
    const data = format === 'json' 
      ? JSON.stringify(results, null, 2)
      : 'CSV data would be generated here';
    
    const blob = new Blob([data], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uniprice-results-${new Date().getTime()}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleOptionsChange = (key, value) => {
    setProcessingOptions(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const hasData = priceLists.length > 0;
  const hasResults = results !== null;

  return (
    <Dashboard
      onProcess={handleProcess}
      onReset={reset}
      processing={loading}
      hasData={hasData}
      hasResults={hasResults}
      processingOptions={processingOptions}
      onOptionsChange={handleOptionsChange}
    >
      {/* Error Display */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 text-red-800">
            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
            <p className="font-medium">Error: {error}</p>
          </div>
        </div>
      )}

      {/* File Upload Section */}
      {!hasData && !hasResults && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              De-duplicate Your Price Lists
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload your price list data to automatically detect and remove duplicate entries. 
              Improve data accuracy and consistency with our intelligent de-duplication system.
            </p>
          </div>
          
          <FileUpload 
            onFileUpload={handleFileUpload}
            loading={loading}
          />
        </div>
      )}

      {/* Data Display Section */}
      {hasData && !hasResults && (
        <PriceListTable 
          data={priceLists}
          loading={loading}
        />
      )}

      {/* Results Section */}
      {hasResults && (
        <div className="space-y-6">
          <ResultsPanel 
            results={results}
            onDownload={handleDownload}
            loading={loading}
          />
          
          {hasData && (
            <div className="mt-6">
              <PriceListTable 
                data={results.uniqueItems}
                loading={loading}
              />
            </div>
          )}
        </div>
      )}
    </Dashboard>
  );
}

export default App;