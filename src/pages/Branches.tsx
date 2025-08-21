import { Title, Card, Button, Badge } from '@mantine/core';
import { IconMapPin, IconPhone, IconClock, IconCheck, IconCreditCard, IconTruck } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

const Branches = () => {
  const branches = [
    {
      name: 'Cuddalore Branch',
      address: '45 Main Road, Near Bus Stand',
      city: 'Cuddalore - 607001',
      phone: '+91 4142 234567',
      status: 'Open Now',
      link: '/cuddalore-directions'
    },
    {
      name: 'Panruti Branch',
      address: '78 Market Street',
      city: 'Panruti - 607106',
      phone: '+91 4142 345678',
      status: 'Open Now',
      link: '/panruti-directions'
    },
    {
      name: 'Virudhachalam Branch',
      address: '123 Gandhi Road',
      city: 'Virudhachalam - 606001',
      phone: '+91 4143 456789',
      status: 'Open Now',
      link: '/virudhachalam-directions'
    }
  ];

  const benefits = [
    {
      icon: <IconCheck className="h-12 w-12" />,
      title: 'Expert Consultation',
      description: 'Get personalized advice from our construction material experts'
    },
    {
      icon: <IconCreditCard className="h-12 w-12" />,
      title: 'Instant Quotes',
      description: 'Get immediate pricing for your construction needs'
    },
    {
      icon: <IconTruck className="h-12 w-12" />,
      title: 'Same Day Delivery',
      description: 'Quick delivery service available from all our branches'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
               Our Branch Network
             </h1>
             <p className="max-w-xl mx-auto text-xl text-gray-200 mb-8">
               Serving you across Tamil Nadu with strategically located branches
             </p>
          </div>
        </div>
      </div>

      {/* Main Branch Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Head Office - Chidambaram
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Our main branch and distribution center
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:flex-shrink-0 md:w-1/2">
              <iframe 
                className="w-full h-full min-h-[300px]" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.6521教育1234567!2d79.6944!3d11.4016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54c2c7b1b8880d%3A0x6c5787a0d314ad0b!2sChidambaram%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Chidambaram Office Location"
              />
            </div>
            <div className="p-8 md:w-1/2">
              <div className="uppercase tracking-wide text-sm text-orange-500 font-semibold">Head Office</div>
              <h3 className="mt-2 text-2xl font-semibold text-gray-900">Sree PR Steels</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-start">
                  <IconMapPin className="h-6 w-6 text-orange-500 mt-1" />
                  <p className="ml-3 text-gray-700">
                    123 Temple Street, Near Nataraja Temple<br />
                    Chidambaram - 608001<br />
                    Tamil Nadu, India
                  </p>
                </div>
                <div className="flex items-start">
                  <IconPhone className="h-6 w-6 text-orange-500 mt-1" />
                  <div className="ml-3">
                    <p className="text-gray-700">Phone: +91 4144 123456</p>
                    <p className="text-gray-700">Mobile: +91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <IconClock className="h-6 w-6 text-orange-500 mt-1" />
                  <div className="ml-3">
                    <p className="text-gray-700">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p className="text-gray-700">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Branch Network */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Our Branch Network</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <Card key={index} shadow="sm" padding="lg" radius="md" withBorder>
                <Title order={3} mb="md">{branch.name}</Title>
                <div className="space-y-3">
                  <p className="text-gray-600">
                    {branch.address}<br />
                    {branch.city}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-medium">Phone:</span> {branch.phone}
                  </p>
                  <div className="flex justify-between items-center mt-4">
                    <Badge color="green" variant="light">{branch.status}</Badge>
                    <Button 
                      component={Link}
                      to={branch.link}
                      variant="filled" 
                      color="orange" 
                      size="sm"
                      leftSection={<IconMapPin className="h-4 w-4" />}
                    >
                      Get Directions
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Branch Benefits */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">Why Visit Our Branches?</h2>
          <p className="mt-4 text-xl text-gray-600">Experience our services firsthand at any of our locations</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto h-12 w-12 text-orange-500 mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-medium text-gray-900">{benefit.title}</h3>
              <p className="mt-2 text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Branches;
