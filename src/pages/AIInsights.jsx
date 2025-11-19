import { useState } from 'react';
import AIInputBox from '../components/AIInputBox';

const AIInsights = ({ commodityData }) => {
  const [response, setResponse] = useState(null);
  const [conversationHistory, setConversationHistory] = useState([]);

  // Mock AI response - Replace with actual API call later
  const handleAIQuery = async (query) => {
    // TODO: Replace this with actual backend API call
    // const response = await axios.post('/api/ai/query', { query, data: commodityData });
    
    // Mock response logic
    const mockResponse = generateMockResponse(query, commodityData);
    
    const newEntry = {
      query,
      response: mockResponse,
      timestamp: new Date().toISOString(),
    };

    setResponse(mockResponse);
    setConversationHistory(prev => [...prev, newEntry]);
  };

  // Mock response generator
  const generateMockResponse = (query, data) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('highest') || lowerQuery.includes('top')) {
      const sorted = [...data].sort((a, b) => 
        (b['Total Value (USD)'] || 0) - (a['Total Value (USD)'] || 0)
      );
      const top3 = sorted.slice(0, 3);
      return `Based on 2023 data, the top 3 commodities by total value are:\n\n` +
        top3.map((item, i) => 
          `${i + 1}. ${item.Commodity}: $${(item['Total Value (USD)'] || 0).toLocaleString()}`
        ).join('\n') +
        `\n\nThese commodities represent the economic backbone of California's agricultural sector.`;
    }
    
    if (lowerQuery.includes('export')) {
      const withExports = data.filter(item => item['Export Value (USD)'] > 0);
      const topExport = withExports.reduce((max, item) => 
        (item['Export Value (USD)'] || 0) > (max['Export Value (USD)'] || 0) ? item : max
      , withExports[0]);
      
      return `The commodity with the highest export value in 2023 is ${topExport.Commodity} ` +
        `with exports totaling $${(topExport['Export Value (USD)'] || 0).toLocaleString()}. ` +
        `This represents ${topExport['CA Share of U.S. Exports (%)'] || 'No data'}% of total U.S. exports for this commodity.`;
    }
    
    if (lowerQuery.includes('organic')) {
      const withOrganic = data.filter(item => item['Organic Harvested Acres'] > 0);
      return `Among the commodities tracked, ${withOrganic.length} have organic production. ` +
        `Here's a breakdown:\n\n` +
        withOrganic.map(item => 
          `• ${item.Commodity}: ${(item['Organic Harvested Acres'] || 0).toLocaleString()} organic acres` +
          ` (${item['Organic Producer Count'] || 0} producers)`
        ).join('\n') +
        `\n\nOrganic farming continues to grow in California, driven by consumer demand and sustainable practices.`;
    }
    
    // Default response
    return `Thank you for your question about "${query}". Based on the 2022-2023 California agricultural data, ` +
      `I can provide insights across ${data.length / 2} major commodities with two years of data, ` +
      `including dairy, grapes, cattle, lettuce, almonds, strawberries, tomatoes, and carrots.\n\n` +
      `To get specific insights, try asking about:\n` +
      `• Top commodities by value or production\n` +
      `• Export performance and trends\n` +
      `• Organic vs conventional comparison\n` +
      `• Year-over-year changes (2022 to 2023)\n` +
      `• Yield and price analysis`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI Insights
        </h1>
        <p className="text-gray-600">
          Ask questions about California agricultural data and get AI-powered insights
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div>
          <AIInputBox onSubmit={handleAIQuery} />
        </div>

        {/* Response Section */}
        <div>
          {response ? (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start mb-4">
                <div className="bg-primary-100 rounded-full p-2 mr-3">
                  <span className="text-2xl">🤖</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Response</h3>
                  <div className="text-gray-700 whitespace-pre-line">
                    {response}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg shadow-md p-12 text-center">
              <div className="text-6xl mb-4">💡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Ready to help!
              </h3>
              <p className="text-gray-600">
                Ask a question about the agricultural data to get started
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Conversation History */}
      {conversationHistory.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conversation History</h2>
          <div className="space-y-4">
            {conversationHistory.map((entry, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start mb-4">
                  <div className="bg-blue-100 rounded-full p-2 mr-3">
                    <span className="text-xl">👤</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">
                      {new Date(entry.timestamp).toLocaleString()}
                    </p>
                    <p className="text-gray-900 font-medium">{entry.query}</p>
                  </div>
                </div>
                <div className="flex items-start ml-11 pl-3 border-l-2 border-primary-200">
                  <div className="text-gray-700 whitespace-pre-line">
                    {entry.response}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
