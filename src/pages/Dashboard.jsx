import { useState, useMemo } from 'react';
import CommodityDropdown from '../components/CommodityDropdown';
import SummaryCards from '../components/SummaryCards';
import CommodityCharts from '../components/CommodityCharts';
import CommodityTable from '../components/CommodityTable';

const Dashboard = ({ commodityData }) => {
  const [selectedCommodity, setSelectedCommodity] = useState('');
  const [selectedYear, setSelectedYear] = useState('2023');
  const [comparisonMode, setComparisonMode] = useState(false);

  // Get unique commodities
  const commodities = useMemo(() => {
    return [...new Set(commodityData.map(item => item.Commodity))].filter(Boolean);
  }, [commodityData]);

  // Get available years
  const availableYears = useMemo(() => {
    return [...new Set(commodityData.map(item => item.Year))].sort().reverse();
  }, [commodityData]);

  // Get data for selected commodity and year
  const selectedData = useMemo(() => {
    if (!selectedCommodity) return null;
    return commodityData.find(
      item => item.Commodity === selectedCommodity && item.Year === parseInt(selectedYear)
    );
  }, [commodityData, selectedCommodity, selectedYear]);

  // Get comparison data (previous year)
  const comparisonData = useMemo(() => {
    if (!selectedCommodity || !comparisonMode) return null;
    const currentYear = parseInt(selectedYear);
    const previousYear = currentYear - 1;
    return commodityData.find(
      item => item.Commodity === selectedCommodity && item.Year === previousYear
    );
  }, [commodityData, selectedCommodity, selectedYear, comparisonMode]);

  // Calculate year-over-year changes
  const yearOverYearChanges = useMemo(() => {
    if (!selectedData || !comparisonData) return null;
    
    const calculateChange = (current, previous) => {
      if (!current || !previous || current === 0 || previous === 0) return null;
      return ((current - previous) / previous * 100).toFixed(2);
    };

    return {
      totalValue: calculateChange(selectedData['Total Value (USD)'], comparisonData['Total Value (USD)']),
      production: calculateChange(selectedData.Production, comparisonData.Production),
      exportValue: calculateChange(selectedData['Export Value (USD)'], comparisonData['Export Value (USD)']),
      price: calculateChange(selectedData.Price, comparisonData.Price),
      organicAcres: calculateChange(selectedData['Organic Harvested Acres'], comparisonData['Organic Harvested Acres']),
      yield: calculateChange(selectedData.Yield, comparisonData.Yield),
    };
  }, [selectedData, comparisonData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          California Agricultural Dashboard
        </h1>
        <p className="text-gray-600">
          Explore comprehensive data on California's top 8 agricultural commodities (2022-2023)
        </p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <CommodityDropdown
          commodities={commodities}
          selectedCommodity={selectedCommodity}
          onCommodityChange={setSelectedCommodity}
        />
        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
            Select Year
          </label>
          <select
            id="year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-900"
          >
            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="comparison" className="block text-sm font-medium text-gray-700 mb-2">
            Year Comparison
          </label>
          <button
            onClick={() => setComparisonMode(!comparisonMode)}
            className={`w-full px-4 py-3 rounded-lg font-semibold transition-colors ${
              comparisonMode
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {comparisonMode ? '✓ Comparison On' : 'Enable Comparison'}
          </button>
        </div>
      </div>
      {/* Content */}
      {!selectedCommodity ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">🌾</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Welcome to PortPlateAI Dashboard
          </h2>
          <p className="text-gray-600">
            Select a commodity and year to view detailed analytics and insights
          </p>
        </div>
      ) : !selectedData ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-yellow-800">No data available for the selected commodity and year.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Year-over-Year Comparison Banner */}
          {comparisonMode && comparisonData && yearOverYearChanges && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                📊 Year-over-Year Comparison ({selectedYear} vs {parseInt(selectedYear) - 1})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Total Value', value: yearOverYearChanges.totalValue, icon: '💰' },
                  { label: 'Production', value: yearOverYearChanges.production, icon: '📦' },
                  { label: 'Export Value', value: yearOverYearChanges.exportValue, icon: '🌍' },
                  { label: 'Price', value: yearOverYearChanges.price, icon: '💵' },
                  { label: 'Organic Acres', value: yearOverYearChanges.organicAcres, icon: '🌱' },
                  { label: 'Yield', value: yearOverYearChanges.yield, icon: '📊' },
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="text-2xl mb-1">{item.icon}</div>
                    <div className="text-xs text-gray-600 mb-1">{item.label}</div>
                    {item.value !== null ? (
                      <div className={`text-lg font-bold ${
                        parseFloat(item.value) > 0 ? 'text-green-600' : 
                        parseFloat(item.value) < 0 ? 'text-red-600' : 
                        'text-gray-600'
                      }`}>
                        {parseFloat(item.value) > 0 ? '+' : ''}{item.value}%
                      </div>
                    ) : (
                      <div className="text-sm text-gray-400">No data</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary Cards */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics for {selectedYear}</h2>
            <SummaryCards data={selectedData} comparisonData={comparisonMode ? comparisonData : null} />
          </div>

          {/* Charts */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Visualizations</h2>
            <CommodityCharts data={selectedData} comparisonData={comparisonMode ? comparisonData : null} year={selectedYear} />
          </div>

          {/* Detailed Table */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Detailed Information</h2>
            <CommodityTable data={selectedData} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
