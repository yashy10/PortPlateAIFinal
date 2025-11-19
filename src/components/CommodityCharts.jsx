import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const CommodityCharts = ({ data, comparisonData, year }) => {
  // Chart 1: Production vs Total Value (with comparison if enabled)
  const productionValueData = comparisonData ? [
    {
      year: parseInt(year) - 1,
      Production: comparisonData.Production || 0,
      'Total Value (M)': (comparisonData['Total Value (USD)'] || 0) / 1000000,
    },
    {
      year: parseInt(year),
      Production: data.Production || 0,
      'Total Value (M)': (data['Total Value (USD)'] || 0) / 1000000,
    },
  ] : [
    {
      name: 'Production',
      value: data.Production || 0,
      unit: data['Production Unit'] || '',
    },
    {
      name: 'Total Value',
      value: (data['Total Value (USD)'] || 0) / 1000000,
      unit: 'Million USD',
    },
  ];

  // Chart 2: Export Share
  const exportValue = data['Export Value (USD)'] || 0;
  const totalValue = data['Total Value (USD)'] || 0;
  const domesticValue = totalValue - exportValue;
  
  const exportShareData = [
    { name: 'Export', value: exportValue },
    { name: 'Domestic', value: domesticValue > 0 ? domesticValue : 0 },
  ];

  // Chart 3: Organic vs Non-Organic Acres (with comparison if enabled)
  const organicAcresData = comparisonData ? [
    {
      year: parseInt(year) - 1,
      Organic: comparisonData['Organic Harvested Acres'] || 0,
      Conventional: (comparisonData['Harvested Acres'] || 0) - (comparisonData['Organic Harvested Acres'] || 0),
    },
    {
      year: parseInt(year),
      Organic: data['Organic Harvested Acres'] || 0,
      Conventional: (data['Harvested Acres'] || 0) - (data['Organic Harvested Acres'] || 0),
    },
  ] : [
    { name: 'Organic', value: data['Organic Harvested Acres'] || 0 },
    { name: 'Conventional', value: (data['Harvested Acres'] || 0) - (data['Organic Harvested Acres'] || 0) },
  ];

  const COLORS = ['#22c55e', '#3b82f6', '#a855f7', '#f59e0b'];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <div className="space-y-8">
      {/* Chart 1: Production & Total Value */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {comparisonData ? 'Year-over-Year Comparison' : 'Production & Total Value'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          {comparisonData ? (
            <LineChart data={productionValueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="Production" stroke="#3b82f6" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="Total Value (M)" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          ) : (
            <BarChart data={productionValueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                formatter={(value, name, props) => [
                  `${formatNumber(value)} ${props.payload.unit}`,
                  name
                ]}
              />
              <Legend />
              <Bar dataKey="value" fill="#22c55e" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 2: Export Share */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Export vs Domestic Value</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={exportShareData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {exportShareData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Organic vs Conventional Acres */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {comparisonData ? 'Organic Acres Comparison' : 'Organic vs Conventional Acres'}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            {comparisonData ? (
              <BarChart data={organicAcresData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => `${formatNumber(value)} acres`} />
                <Legend />
                <Bar dataKey="Organic" fill="#10b981" />
                <Bar dataKey="Conventional" fill="#6b7280" />
              </BarChart>
            ) : (
              <PieChart>
                <Pie
                  data={organicAcresData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {organicAcresData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index + 2]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${formatNumber(value)} acres`} />
                <Legend />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CommodityCharts;
