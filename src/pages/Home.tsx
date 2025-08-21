import { Link } from 'react-router-dom';
import { IconPhone, IconMapPin, IconMail, IconShieldCheck } from '@tabler/icons-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero-image relative">
        <div 
          className="relative bg-cover bg-center py-32 md:py-40"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1587582423116-ec07293f0395?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                 Premium Cement & Steel Solutions in Chidambaram
               </h1>
               <p className="max-w-xl mx-auto text-xl text-gray-200 mb-8">
                 Trusted by builders and contractors across Cuddalore district for over two decades
               </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/products"
                  className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 md:py-4 md:text-lg md:px-10 hover:border hover:border-white hover:border-solid transition-all transform hover:scale-110 hover:rotate-2 hover:translate-y-[-4px] active:translate-y-1 active:scale-95 hover:shadow-lg"
                >
                  Our Products
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 md:py-4 md:text-lg md:px-10 hover:border hover:border-white hover:border-solid transition-all transform hover:scale-110 hover:-rotate-2 hover:translate-y-[-4px] active:translate-y-1 active:scale-95 hover:shadow-lg"
                >
                  Call Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chidambaram Focus Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Serving Chidambaram's Construction Needs
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Local quality materials for{' '}
            <span className="text-green-800">temples</span>, homes, and infrastructure projects
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cement Products */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img className="h-48 w-full object-cover" src="/images/products/cement.jpg" alt="Cement Products" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Cement Products</h3>
              <p className="text-gray-600 mb-4">
                Our OPC and PPC cement varieties are used in major Chidambaram projects including temple renovations and residential complexes.
              </p>
              <Link
                to="/products"
                className="text-orange-500 font-medium hover:text-green-500 transform transition duration-300 hover:-translate-y-10 hover:skew-x-12 hover:shadow-lg hover:scale-110 animate-bounce"
              >
                Explore Products →
              </Link>
            </div>
          </div>

          {/* Steel Manufacturing */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img className="h-48 w-full object-cover" src="/images/products/steel.jpg" alt="Steel Manufacturing" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Steel Manufacturing</h3>
              <p className="text-gray-600 mb-4">
                Locally produced TMT bars and structural steel that meet ISI standards, supporting Chidambaram's growing infrastructure.
              </p>
              <br />
              <div className="transform active:translate-y-1 transition-all ease-in-out">
                <Link
                  to="/branches"
                  className="text-orange-500 font-medium hover:text-green-500 transform transition duration-300 hover:-translate-y-10 hover:skew-x-12 hover:shadow-lg hover:scale-110 animate-bounce"
                >
                  <span>Visit branches →</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Local Projects */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              className="h-48 w-full object-cover" 
              src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
              alt="Construction Projects" 
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Chidambaram Projects</h3>
              <p className="text-gray-600 mb-4">
                We've supplied materials for landmark projects including the Nataraja Temple maintenance and new municipal buildings.
              </p>
              <Link
                to="/projects"
                className="text-orange-500 font-medium hover:text-green-500 transform transition duration-300 hover:-translate-y-10 hover:skew-x-12 hover:shadow-lg hover:scale-110 animate-bounce"
              >
                View Projects →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Local Recognition */}
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Recognized in Chidambaram
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Awards and certifications that demonstrate our commitment to quality
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow text-center transition-transform duration-300 hover:rotate-3 hover:scale-105" style={{ willChange: 'transform' }}>
              <div className="mx-auto h-16 w-16 text-orange-500 mb-4">
                <IconShieldCheck className="h-16 w-16" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">ISI Certified</h3>
              <p className="mt-2 text-gray-500">All our steel products meet Bureau of Indian Standards</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow text-center transition-transform duration-300 hover:rotate-3 hover:scale-105" style={{ willChange: 'transform' }}>
              <div className="mx-auto h-16 w-16 text-orange-500 mb-4">
                <IconShieldCheck className="h-16 w-16" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Best Supplier 2023</h3>
              <p className="mt-2 text-gray-500">Awarded by Chidambaram Builders Association</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow text-center transition-transform duration-300 hover:rotate-3 hover:scale-105" style={{ willChange: 'transform' }}>
              <div className="mx-auto h-16 w-16 text-orange-500 mb-4">
                <IconShieldCheck className="h-16 w-16" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">50+ Projects</h3>
              <p className="mt-2 text-gray-500">Completed in Chidambaram region</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow text-center transition-transform duration-300 hover:rotate-3 hover:scale-105" style={{ willChange: 'transform' }}>
              <div className="mx-auto h-16 w-16 text-orange-500 mb-4">
                <IconShieldCheck className="h-16 w-16" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Local Economy</h3>
              <p className="mt-2 text-gray-500">Supporting 100+ jobs in Cuddalore district</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-50 rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Chidambaram Office</h2>
              <p className="text-gray-600 mb-6">
                Visit our showroom and distribution center in Chidambaram for all your construction material needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 text-orange-500">
                    <IconMapPin className="h-6 w-6" />
                  </div>
                  <p className="ml-3 text-gray-700">
                    123 Temple Street, Near Nataraja Temple, Chidambaram - 608001
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 text-orange-500">
                    <IconPhone className="h-6 w-6" />
                  </div>
                  <p className="ml-3 text-gray-700">
                    +91 4144 123456
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 text-orange-500">
                    <IconMail className="h-6 w-6" />
                  </div>
                  <p className="ml-3 text-gray-700">
                    info@Sreeprchidambaram.com
                  </p>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 bg-gray-50 p-8 md:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={3} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <button 
                    type="submit" 
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                  >
                    Call Us
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
