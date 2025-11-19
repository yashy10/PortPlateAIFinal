const CommodityTable = ({ data }) => {
  const formatValue = (value) => {
    if (value === null || value === undefined || value === '') return 'No Data';
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-US').format(value);
    }
    return value;
  };

  const tableData = [
    { label: 'Commodity', value: data.Commodity },
    { label: 'Year', value: data.Year },
    { label: 'Planted Acres', value: formatValue(data['Planted Acres']) },
    { label: 'Harvested Acres', value: formatValue(data['Harvested Acres']) },
    { label: 'Yield', value: data.Yield ? `${formatValue(data.Yield)} ${data['Yield Unit'] || ''}` : 'No Data' },
    { label: 'Production', value: data.Production ? `${formatValue(data.Production)} ${data['Production Unit'] || ''}` : 'No Data' },
    { label: 'Utilized Production', value: formatValue(data['Utilized Production']) },
    { label: 'Price', value: data.Price ? `$${formatValue(data.Price)} ${data['Price Unit'] || ''}` : 'No Data' },
    { label: 'Total Value (USD)', value: data['Total Value (USD)'] ? `$${formatValue(data['Total Value (USD)'])}` : 'No Data' },
    { label: 'U.S. Rank', value: formatValue(data['U.S. Rank']) },
    { label: 'CA Share of U.S. Receipts (%)', value: data['CA Share of U.S. Receipts (%)'] ? `${formatValue(data['CA Share of U.S. Receipts (%)'])}%` : 'No Data' },
    { label: 'Export Value (USD)', value: data['Export Value (USD)'] ? `$${formatValue(data['Export Value (USD)'])}` : 'No Data' },
    { label: 'Export Change (%)', value: data['Export Change (%)'] ? `${formatValue(data['Export Change (%)'])}%` : 'No Data' },
    { label: 'CA Share of U.S. Exports (%)', value: data['CA Share of U.S. Exports (%)'] ? `${formatValue(data['CA Share of U.S. Exports (%)'])}%` : 'No Data' },
    { label: 'Organic Harvested Acres', value: formatValue(data['Organic Harvested Acres']) },
    { label: 'Organic Producer Count', value: formatValue(data['Organic Producer Count']) },
    { label: 'Notes', value: formatValue(data.Notes) },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 bg-primary-600">
        <h3 className="text-lg font-semibold text-white">Detailed Commodity Data</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Attribute
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Value
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tableData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {row.label}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CommodityTable;
