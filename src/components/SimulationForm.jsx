import { useState } from 'react';

const SimulationForm = ({ onSimulate }) => {
  const [formData, setFormData] = useState({
    commodity: '',
    delayHours: '',
    temperature: '',
    coldStorage: 'no',
  });

  const commodities = [
    'Dairy Products (Milk)',
    'Grapes (All)',
    'Cattle & Calves',
    'Lettuce (All)',
    'Almonds (Shelled)',
    'Strawberries (All)',
    'Tomatoes (All)',
    'Carrots (All)',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSimulate(formData);
  };

  const isFormValid = formData.commodity && formData.delayHours && formData.temperature;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div>
        <label htmlFor="commodity" className="block text-sm font-medium text-gray-700 mb-2">
          Commodity
        </label>
        <select
          id="commodity"
          name="commodity"
          value={formData.commodity}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">-- Select Commodity --</option>
          {commodities.map((commodity) => (
            <option key={commodity} value={commodity}>
              {commodity}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="delayHours" className="block text-sm font-medium text-gray-700 mb-2">
          Transportation Delay (hours)
        </label>
        <input
          type="number"
          id="delayHours"
          name="delayHours"
          value={formData.delayHours}
          onChange={handleChange}
          min="0"
          max="168"
          placeholder="e.g., 24"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
        <p className="mt-1 text-sm text-gray-500">Maximum: 168 hours (7 days)</p>
      </div>

      <div>
        <label htmlFor="temperature" className="block text-sm font-medium text-gray-700 mb-2">
          Average Temperature (°F)
        </label>
        <input
          type="number"
          id="temperature"
          name="temperature"
          value={formData.temperature}
          onChange={handleChange}
          min="0"
          max="120"
          placeholder="e.g., 75"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Cold Storage Available?
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="coldStorage"
              value="yes"
              checked={formData.coldStorage === 'yes'}
              onChange={handleChange}
              className="mr-2 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Yes</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="coldStorage"
              value="no"
              checked={formData.coldStorage === 'no'}
              onChange={handleChange}
              className="mr-2 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">No</span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={!isFormValid}
        className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        🔬 Run Simulation
      </button>
    </form>
  );
};

export default SimulationForm;
