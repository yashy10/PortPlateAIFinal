const SummaryCards = ({ data, comparisonData }) => {
  const formatCurrency = (value) => {
    if (!value && value !== 0) return 'No data';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    if (!value && value !== 0) return 'No data';
    return new Intl.NumberFormat('en-US').format(value);
  };

  const calculateChange = (current, previous) => {
    if (!current || !previous || current === 0 || previous === 0) return null;
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const getChangeIndicator = (change) => {
    if (!change) return null;
    const changeNum = parseFloat(change);
    if (changeNum > 0) {
      return <span className="text-green-600 text-sm ml-2">↑ {change}%</span>;
    } else if (changeNum < 0) {
      return <span className="text-red-600 text-sm ml-2">↓ {Math.abs(change)}%</span>;
    }
    return null;
  };

  const cardsData = [
    {
      title: 'Total Value',
      current: data['Total Value (USD)'],
      previous: comparisonData ? comparisonData['Total Value (USD)'] : null,
      formatter: formatCurrency,
      icon: '💰',
      color: 'bg-green-500',
    },
    {
      title: 'Production',
      current: data.Production,
      previous: comparisonData ? comparisonData.Production : null,
      formatter: (val) => val ? `${formatNumber(val)} ${data['Production Unit'] || ''}` : 'No data',
      icon: '📦',
      color: 'bg-blue-500',
    },
    {
      title: 'Export Value',
      current: data['Export Value (USD)'],
      previous: comparisonData ? comparisonData['Export Value (USD)'] : null,
      formatter: formatCurrency,
      icon: '🌍',
      color: 'bg-purple-500',
    },
    {
      title: 'Price',
      current: data.Price,
      previous: comparisonData ? comparisonData.Price : null,
      formatter: (val) => val ? `$${formatNumber(val)} ${data['Price Unit'] || ''}` : 'No data',
      icon: '💵',
      color: 'bg-yellow-500',
    },
    {
      title: 'Organic Acres',
      current: data['Organic Harvested Acres'],
      previous: comparisonData ? comparisonData['Organic Harvested Acres'] : null,
      formatter: formatNumber,
      icon: '🌱',
      color: 'bg-emerald-500',
    },
    {
      title: 'Yield',
      current: data.Yield,
      previous: comparisonData ? comparisonData.Yield : null,
      formatter: (val) => val ? `${formatNumber(val)} ${data['Yield Unit'] || ''}` : 'No data',
      icon: '📊',
      color: 'bg-indigo-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cardsData.map((card, index) => {
        const change = comparisonData ? calculateChange(card.current, card.previous) : null;
        
        return (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-600 text-sm font-medium mb-1">{card.title}</p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-bold text-gray-900">{card.formatter(card.current)}</p>
                  {change && getChangeIndicator(change)}
                </div>
              </div>
              <div className={`${card.color} rounded-full p-3 text-2xl`}>
                {card.icon}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
