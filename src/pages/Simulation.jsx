import { useState } from 'react';
import SimulationForm from '../components/SimulationForm';

const Simulation = () => {
  const [results, setResults] = useState(null);

  // Mock simulation logic - Replace with actual backend API call later
  const runSimulation = (formData) => {
    // TODO: Replace with actual backend API call
    // const response = await axios.post('/api/simulate', formData);
    
    const { commodity, delayHours, temperature, coldStorage } = formData;
    
    // Mock calculation logic
    const baselineSpoilage = calculateSpoilage(commodity, delayHours, temperature, coldStorage);
    const economicLoss = calculateEconomicLoss(commodity, baselineSpoilage);
    const riskCategory = determineRiskCategory(baselineSpoilage);
    
    setResults({
      spoilagePercent: baselineSpoilage,
      economicLoss,
      riskCategory,
      commodity,
      delayHours,
      temperature,
      coldStorage,
    });
  };

  // Mock spoilage calculation
  const calculateSpoilage = (commodity, delayHours, temperature, coldStorage) => {
    let spoilage = 0;
    
    // Base spoilage rates by commodity (per hour)
    const spoilageRates = {
      'Dairy Products (Milk)': 2.5,
      'Grapes (All)': 1.2,
      'Cattle & Calves': 0.3,
      'Lettuce (All)': 3.0,
      'Almonds (Shelled)': 0.1,
      'Strawberries (All)': 4.0,
      'Tomatoes (All)': 2.0,
      'Carrots (All)': 1.5,
    };
    
    const baseRate = spoilageRates[commodity] || 1.0;
    
    // Calculate base spoilage
    spoilage = baseRate * (delayHours / 24);
    
    // Temperature adjustment (optimal is 35-40°F for most produce)
    if (temperature > 70) {
      spoilage *= 1.5;
    } else if (temperature > 50) {
      spoilage *= 1.2;
    }
    
    // Cold storage reduces spoilage by 60%
    if (coldStorage === 'yes') {
      spoilage *= 0.4;
    }
    
    // Cap at 100%
    return Math.min(spoilage, 100).toFixed(2);
  };

  // Mock economic loss calculation
  const calculateEconomicLoss = (commodity, spoilagePercent) => {
    // Mock total values (in millions)
    const commodityValues = {
      'Dairy Products (Milk)': 7830,
      'Grapes (All)': 6460,
      'Cattle & Calves': 3920,
      'Lettuce (All)': 2680,
      'Almonds (Shelled)': 4120,
      'Strawberries (All)': 3840,
      'Tomatoes (All)': 1520,
      'Carrots (All)': 890,
    };
    
    const totalValue = commodityValues[commodity] || 1000;
    const loss = (totalValue * (spoilagePercent / 100)).toFixed(2);
    
    return loss;
  };

  // Determine risk category
  const determineRiskCategory = (spoilagePercent) => {
    if (spoilagePercent < 5) return { level: 'Low', color: 'text-green-600', bg: 'bg-green-100' };
    if (spoilagePercent < 15) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    if (spoilagePercent < 30) return { level: 'High', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { level: 'Critical', color: 'text-red-600', bg: 'bg-red-100' };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Spoilage & Loss Simulation
        </h1>
        <p className="text-gray-600">
          Estimate potential spoilage and economic loss based on transportation conditions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div>
          <SimulationForm onSimulate={runSimulation} />
          
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">ℹ️ Simulation Info</h3>
            <p className="text-sm text-blue-800">
              This simulation uses mock formulas to estimate spoilage based on:
            </p>
            <ul className="text-sm text-blue-800 mt-2 space-y-1 list-disc list-inside">
              <li>Commodity-specific degradation rates</li>
              <li>Transportation delay duration</li>
              <li>Average temperature exposure</li>
              <li>Cold storage availability</li>
            </ul>
          </div>
        </div>

        {/* Results Section */}
        <div>
          {results ? (
            <div className="space-y-6">
              {/* Summary Card */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Simulation Results</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Commodity:</span>
                    <span className="font-semibold text-gray-900">{results.commodity}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Delay Duration:</span>
                    <span className="font-semibold text-gray-900">{results.delayHours} hours</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Temperature:</span>
                    <span className="font-semibold text-gray-900">{results.temperature}°F</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Cold Storage:</span>
                    <span className="font-semibold text-gray-900">{results.coldStorage === 'yes' ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Estimated Spoilage</p>
                      <p className="text-3xl font-bold text-gray-900">{results.spoilagePercent}%</p>
                    </div>
                    <div className="text-4xl">📉</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Predicted Economic Loss</p>
                      <p className="text-3xl font-bold text-red-600">${results.economicLoss}M</p>
                    </div>
                    <div className="text-4xl">💸</div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Risk Category</p>
                      <span className={`inline-block px-4 py-2 rounded-full font-semibold ${results.riskCategory.bg} ${results.riskCategory.color}`}>
                        {results.riskCategory.level}
                      </span>
                    </div>
                    <div className="text-4xl">⚠️</div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Recommendations</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  {results.coldStorage === 'no' && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Consider using refrigerated transportation to reduce spoilage by up to 60%</span>
                    </li>
                  )}
                  {results.temperature > 70 && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>High temperatures significantly increase spoilage. Maintain cooler conditions during transport.</span>
                    </li>
                  )}
                  {results.delayHours > 48 && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Extended delays increase risk. Optimize logistics to reduce transportation time.</span>
                    </li>
                  )}
                  {results.riskCategory.level === 'Critical' && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>CRITICAL: Immediate action required. Current conditions will result in significant loss.</span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg shadow-md p-12 text-center">
              <div className="text-6xl mb-4">🔬</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Ready to Simulate
              </h3>
              <p className="text-gray-600">
                Fill out the form to run a spoilage simulation
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulation;
