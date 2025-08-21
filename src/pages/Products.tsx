import { useState } from 'react';
import { Title, Text, Card, Image, Button, Badge, Select, TextInput, Group } from '@mantine/core';
import { IconShieldCheck, IconTruck, IconHeadset, IconCheck } from '@tabler/icons-react';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('cement');

  const categories = [
    { id: 'cement', label: 'Cement Products' },
    { id: 'steel', label: 'Steel Products' },
    { id: 'chemicals', label: 'Construction Chemicals' }
  ];

  const cementProducts = [
    {
      id: 'opc',
      name: 'OPC 53 Grade',
      image: '/images/products/opc.jpg',
      description: 'Ordinary Portland Cement 53 Grade for high-strength concrete applications. Ideal for bridges, high-rise buildings, and heavy construction.',
      price: '₹380/bag',
      status: 'In Stock',
      statusColor: 'green'
    },
    {
      id: 'ppc',
      name: 'PPC Cement',
      image: '/images/products/ppc.jpg',
      description: 'Portland Pozzolana Cement with fly ash for better durability and reduced heat generation. Perfect for mass concrete and marine structures.',
      price: '₹360/bag',
      status: 'In Stock',
      statusColor: 'green'
    },
    {
      id: 'white',
      name: 'White Cement',
      image: '/images/products/whitecement.jpg',
      description: 'Premium white cement for decorative applications, architectural finishes, and artistic concrete work.',
      price: '₹650/bag',
      status: 'Limited Stock',
      statusColor: 'yellow'
    }
  ];

  const steelProducts = [
    {
      id: 'tmt',
      name: 'TMT Bars',
      image: '/images/products/steel.jpg',
      description: 'Thermo-Mechanically Treated bars available in 8mm to 32mm diameters. ISI certified for structural applications.',
      price: '₹58,000/ton',
      status: 'In Stock',
      statusColor: 'green'
    },
    {
      id: 'structural',
      name: 'Structural Steel',
      image: '/images/products/steel.jpg',
      description: 'ISMB, ISMC, ISMC channels and angles for industrial and commercial construction projects.',
      price: '₹62,000/ton',
      status: 'In Stock',
      statusColor: 'green'
    },
    {
      id: 'wire',
      name: 'Steel Wire',
      image: '/images/products/steel.jpg',
      description: 'High-quality steel wire for binding, fencing, and construction applications. Available in various gauges.',
      price: '₹75/kg',
      status: 'In Stock',
      statusColor: 'green'
    }
  ];

  const chemicalProducts = [
    {
      id: 'admixtures',
      name: 'Concrete Admixtures',
      image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a7f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      description: 'Water reducers, superplasticizers, and accelerators for improved concrete performance and workability.',
      price: '₹180/liter',
      status: 'In Stock',
      statusColor: 'green'
    },
    {
      id: 'waterproofing',
      name: 'Waterproofing Solutions',
      image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a7f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      description: 'Liquid and sheet waterproofing materials for basements, terraces, and water-retaining structures.',
      price: '₹450/kg',
      status: 'In Stock',
      statusColor: 'green'
    },
    {
      id: 'tile-adhesives',
      name: 'Tile Adhesives',
      image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a7f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      description: 'High-performance tile adhesives and grouts for ceramic, vitrified, and natural stone tiles.',
      price: '₹85/kg',
      status: 'In Stock',
      statusColor: 'green'
    }
  ];

  const getProductsByCategory = (category: string) => {
    switch (category) {
      case 'cement':
        return cementProducts;
      case 'steel':
        return steelProducts;
      case 'chemicals':
        return chemicalProducts;
      default:
        return cementProducts;
    }
  };

  const features = [
    {
      icon: <IconShieldCheck className="h-16 w-16" />,
      title: 'ISI Certified',
      description: 'All products meet Bureau of Indian Standards specifications'
    },
    {
      icon: <IconTruck className="h-16 w-16" />,
      title: 'Same Day Delivery',
      description: 'Quick delivery within Chidambaram and surrounding areas'
    },
    {
      icon: <IconHeadset className="h-16 w-16" />,
      title: 'Technical Support',
      description: 'Expert guidance for product selection and application'
    }
  ];

  const bulkOrderFeatures = [
    'Special pricing for orders above 100 bags/5 tons',
    'Dedicated project manager for large orders',
    'Flexible payment terms for approved customers'
  ];

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1581093450021-4a7360e9a7f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
               Premium Construction Materials
             </h1>
             <p className="max-w-xl mx-auto text-xl text-gray-200 mb-8">
               Quality cement and steel products for all your construction needs in Chidambaram
             </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                size="lg"
                variant={activeCategory === 'cement' ? 'filled' : 'outline'}
                color="orange"
                onClick={() => setActiveCategory('cement')}
              >
                Cement Products
              </Button>
              <Button 
                size="lg"
                variant={activeCategory === 'steel' ? 'filled' : 'outline'}
                color="orange"
                onClick={() => setActiveCategory('steel')}
              >
                Steel Products
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <Title order={2} className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Product Range
          </Title>
          <Text className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            From premium cement to high-quality steel, we provide everything you need for your construction projects
          </Text>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <Group>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'filled' : 'light'}
                color="orange"
                onClick={() => setActiveCategory(category.id)}
                className="transition-all duration-300"
              >
                {category.label}
              </Button>
            ))}
          </Group>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {getProductsByCategory(activeCategory).map((product) => (
            <Card 
              key={product.id} 
              shadow="sm" 
              padding="lg" 
              radius="md" 
              withBorder
              className="transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
            >
              <Card.Section>
                <Image
                  src={product.image}
                  height={200}
                  alt={product.name}
                />
              </Card.Section>
              <div className="mt-4">
                <div className="flex justify-between items-start mb-2">
                  <Title order={3} size="h4">{product.name}</Title>
                  <Badge 
                    color={product.statusColor === 'green' ? 'green' : 'yellow'} 
                    variant="light"
                  >
                    {product.status}
                  </Badge>
                </div>
                <Text size="sm" c="dimmed" mb="md" lineClamp={3}>
                  {product.description}
                </Text>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">{product.price}</span>
                  <Button 
                    variant="filled" 
                    color="orange" 
                    size="sm"
                  >
                    Call Us
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Product Features */}
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <Title order={2} className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose TSK Products?
            </Title>
            <Text className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Quality, reliability, and local expertise you can trust
            </Text>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow text-center transition-transform duration-300 hover:rotate-3 hover:scale-105">
                <div className="mx-auto h-16 w-16 text-orange-500 mb-4">
                  {feature.icon}
                </div>
                <Title order={3} size="h5" className="text-lg font-medium text-gray-900">
                  {feature.title}
                </Title>
                <Text size="sm" c="dimmed" className="mt-2 text-gray-500">
                  {feature.description}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bulk Order Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-50 rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12">
              <Title order={2} className="text-2xl font-bold text-gray-900 mb-4">
                Bulk Orders & Projects
              </Title>
              <Text className="text-gray-600 mb-6">
                Planning a large construction project? We offer special pricing and dedicated support for bulk orders and ongoing projects.
              </Text>
              <div className="space-y-4">
                {bulkOrderFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 text-orange-500">
                      <IconCheck className="h-6 w-6" />
                    </div>
                    <Text className="ml-3 text-gray-700">
                      {feature}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 bg-gray-50 p-8 md:p-12">
              <Title order={2} className="text-2xl font-bold text-gray-900 mb-4">
                Request Bulk Quote
              </Title>
              <form className="space-y-4">
                <Select
                  label="Project Type"
                  placeholder="Select project type"
                  data={[
                    { value: 'residential', label: 'Residential' },
                    { value: 'commercial', label: 'Commercial' },
                    { value: 'industrial', label: 'Industrial' },
                    { value: 'infrastructure', label: 'Infrastructure' }
                  ]}
                />
                <TextInput
                  label="Estimated Quantity"
                  placeholder="e.g., 500 bags cement, 10 tons steel"
                />
                <TextInput
                  label="Project Timeline"
                  placeholder="e.g., 6 months"
                />
                <Button 
                  type="submit" 
                  variant="filled" 
                  color="orange" 
                  fullWidth
                >
                  Call Us
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
