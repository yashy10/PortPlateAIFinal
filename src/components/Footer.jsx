const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">PortPlateAI</h3>
            <p className="text-gray-300 text-sm">
              Data-driven agricultural analytics for California's top commodities.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Data Sources</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>California Department of Food & Agriculture (CDFA)</li>
              <li>USDA National Agricultural Statistics Service (NASS)</li>
              <li>USDA Economic Research Service</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-300 text-sm">
              Built with ❤️ for agricultural innovation
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} PortPlateAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
