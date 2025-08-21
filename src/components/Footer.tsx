import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Company Info */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Sree PR Steels</h2>
          <p className="text-gray-300">Your Trusted Partner in Construction Materials</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-white">Cement</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-white">Structural Steel</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-white">Construction Chemicals</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Bulk Supply</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Technical Support</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Project Consultancy</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Delivery</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about-us" className="text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-300 hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="text-gray-300 hover:text-white">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700">
          <p className="text-gray-400 text-sm text-center">&copy; 2023 Sree PR Steels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
