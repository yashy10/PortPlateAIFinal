const CommodityDropdown = ({ commodities, selectedCommodity, onCommodityChange }) => {
  return (
    <div className="w-full">
      <label htmlFor="commodity" className="block text-sm font-medium text-gray-700 mb-2">
        Select Commodity
      </label>
      <select
        id="commodity"
        value={selectedCommodity}
        onChange={(e) => onCommodityChange(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-gray-900"
      >
        <option value="">-- Select a Commodity --</option>
        {commodities.map((commodity, index) => (
          <option key={index} value={commodity}>
            {commodity}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CommodityDropdown;
