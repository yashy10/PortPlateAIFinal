import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import AIInsights from './pages/AIInsights';
import Simulation from './pages/Simulation';
import About from './pages/About';

function App() {
  const [commodityData, setCommodityData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load CSV data on app mount
    fetch('/src/data/commodities.csv')
      .then(response => response.text())
      .then(csvText => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            setCommodityData(results.data);
            setLoading(false);
          },
          error: (error) => {
            console.error('Error parsing CSV:', error);
            setError(error.message);
            setLoading(false);
          }
        });
      })
      .catch(err => {
        console.error('Error loading CSV:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          {loading ? (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading data...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <p className="text-red-600">Error loading data: {error}</p>
                <p className="text-gray-600 mt-2">Please ensure commodities.csv is in the /src/data folder</p>
              </div>
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<Dashboard commodityData={commodityData} />} />
              <Route path="/dashboard" element={<Dashboard commodityData={commodityData} />} />
              <Route path="/ai-insights" element={<AIInsights commodityData={commodityData} />} />
              <Route path="/simulation" element={<Simulation />} />
              <Route path="/about" element={<About />} />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
