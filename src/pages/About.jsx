const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          About PortPlateAI
        </h1>
        <p className="text-gray-600">
          Empowering agriculture through data-driven insights
        </p>
      </div>

      <div className="space-y-8">
        {/* Mission */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">🎯</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                PortPlateAI is a comprehensive data analytics platform designed to provide actionable insights 
                into California's agricultural sector. We combine cutting-edge AI technology with extensive 
                agricultural data to help farmers, policymakers, and businesses make informed decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Problem We Solve */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">🔍</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">The Problem We Solve</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                California produces over one-third of the country's vegetables and two-thirds of the nation's 
                fruits and nuts. However, stakeholders often struggle with:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Fragmented and hard-to-access agricultural data</li>
                <li>Difficulty comparing commodity performance across metrics</li>
                <li>Lack of predictive tools for spoilage and economic loss</li>
                <li>Limited insights into organic vs conventional production</li>
                <li>Complex export and domestic market dynamics</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                PortPlateAI centralizes this information and provides intuitive visualizations, AI-powered 
                insights, and simulation tools to address these challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">⚡</div>
            <div className="w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">📊 Interactive Dashboard</h3>
                  <p className="text-gray-700 text-sm">
                    Explore comprehensive metrics including production, value, exports, organic farming, 
                    and more with dynamic visualizations.
                  </p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">🤖 AI Insights</h3>
                  <p className="text-gray-700 text-sm">
                    Ask natural language questions and receive intelligent analysis powered by 
                    advanced language models.
                  </p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">🔬 Spoilage Simulation</h3>
                  <p className="text-gray-700 text-sm">
                    Predict potential crop spoilage and economic losses based on transportation 
                    conditions and storage factors.
                  </p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900 mb-2">📈 Real-time Analytics</h3>
                  <p className="text-gray-700 text-sm">
                    Access up-to-date information on California's top 8 agricultural commodities 
                    with detailed breakdowns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">💻</div>
            <div className="w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Technology Stack</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-gray-900">React</p>
                  <p className="text-sm text-gray-600">Frontend Framework</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-gray-900">Vite</p>
                  <p className="text-sm text-gray-600">Build Tool</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-gray-900">TailwindCSS</p>
                  <p className="text-sm text-gray-600">Styling</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-gray-900">Recharts</p>
                  <p className="text-sm text-gray-600">Data Visualization</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-gray-900">PapaParse</p>
                  <p className="text-sm text-gray-600">CSV Processing</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-gray-900">LangGraph</p>
                  <p className="text-sm text-gray-600">AI Backend (Planned)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Sources */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">📚</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Sources</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our platform aggregates data from trusted government and agricultural sources:
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900">California Department of Food & Agriculture (CDFA)</h3>
                  <p className="text-gray-700 text-sm">State-level production statistics and organic certification data</p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900">USDA National Agricultural Statistics Service (NASS)</h3>
                  <p className="text-gray-700 text-sm">Comprehensive crop reports and national comparisons</p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="font-semibold text-gray-900">USDA Economic Research Service</h3>
                  <p className="text-gray-700 text-sm">Export values and market analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Covered Commodities */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">🌾</div>
            <div className="w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Covered Commodities (2022-2023 Data)</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Dairy Products', icon: '🥛' },
                  { name: 'Grapes', icon: '🍇' },
                  { name: 'Cattle & Calves', icon: '🐄' },
                  { name: 'Lettuce', icon: '🥬' },
                  { name: 'Almonds', icon: '🌰' },
                  { name: 'Strawberries', icon: '🍓' },
                  { name: 'Tomatoes', icon: '🍅' },
                  { name: 'Carrots', icon: '🥕' },
                ].map((commodity) => (
                  <div key={commodity.name} className="bg-primary-50 rounded-lg p-4 text-center">
                    <div className="text-3xl mb-2">{commodity.icon}</div>
                    <p className="font-semibold text-gray-900 text-sm">{commodity.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-start">
            <div className="text-4xl mr-4">👥</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Team</h2>
              <p className="text-gray-700 leading-relaxed">
                PortPlateAI is developed by a dedicated team passionate about leveraging technology 
                to solve real-world agricultural challenges. We believe that accessible data and 
                intelligent insights can drive sustainable growth in California's vital agricultural sector.
              </p>
              <div className="mt-4 p-4 bg-primary-50 rounded-lg">
                <p className="text-gray-900 font-semibold">Want to contribute or learn more?</p>
                <p className="text-gray-700 text-sm mt-1">
                  We're always looking to expand our capabilities and coverage. 
                  Reach out to discuss partnerships or data integration opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Future Roadmap */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow-md p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">🚀 Coming Soon</h2>
          <ul className="space-y-2">
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Multi-year trend analysis and forecasting</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Advanced LangGraph-powered AI insights</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Real-time market price integration</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Weather impact analysis and predictions</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span>
              <span>Expanded commodity coverage</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
