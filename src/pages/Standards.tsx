import { Title, Text, Card, Image, Grid } from '@mantine/core';
import { 
  IconShieldCheck, 
  IconFlask, 
  IconTrophy, 
  IconBuilding, 
  IconUsers,
  IconCheck
} from '@tabler/icons-react';

const Standards = () => {
  const qualityControlProcess = [
    'Regular testing of raw materials',
    'In-process quality checks',
    'Final product testing',
    'Third-party quality audits'
  ];

  const awards = [
    {
      icon: <IconTrophy className="h-6 w-6" />,
      title: 'Best Supplier 2023',
      description: 'Awarded by Chidambaram Builders Association for excellence in quality and service'
    },
    {
      icon: <IconBuilding className="h-6 w-6" />,
      title: 'Quality Excellence',
      description: 'Recognized for maintaining highest quality standards in construction materials'
    },
    {
      icon: <IconUsers className="h-6 w-6" />,
      title: 'Community Impact',
      description: 'Recognized for contribution to local infrastructure development'
    }
  ];

  const testingFacilities = [
    {
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
      title: 'Modern Testing Laboratory',
      features: [
        'Strength testing equipment',
        'Chemical composition analysis',
        'Durability testing facilities'
      ]
    },
    {
      image: 'quality.jpg',
      title: 'Quality Control Measures',
      features: [
        'Automated testing processes',
        'Regular calibration of equipment',
        'Documentation and reporting'
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1587293852726-70656bd9bd28?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
              Quality Standards & Certifications
            </h1>
            <p className="max-w-xl mx-auto text-xl text-gray-200 mb-8">
              Our commitment to excellence through industry-leading standards and recognitions
            </p>
          </div>
        </div>
      </div>

      {/* Quality Standards Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Grid gutter="xl">
          {/* ISI Certifications */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card shadow="lg" padding="xl" radius="md" withBorder>
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-lg mb-6 mx-auto">
                <IconShieldCheck className="h-8 w-8" />
              </div>
              <Title order={3} className="text-2xl font-bold text-gray-900 mb-4 text-center">
                ISI Certifications
              </Title>
              <div className="space-y-4">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Steel Products</h4>
                  <Text size="sm" c="dimmed">
                    IS 1786:2008 - High strength deformed steel bars and wires for concrete reinforcement
                  </Text>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Cement Products</h4>
                  <Text size="sm" c="dimmed">
                    IS 269:2015 - Ordinary Portland Cement specification
                  </Text>
                  <Text size="sm" c="dimmed">
                    IS 1489:2015 - Portland Pozzolana Cement specification
                  </Text>
                </div>
              </div>
            </Card>
          </Grid.Col>

          {/* Quality Control */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card shadow="lg" padding="xl" radius="md" withBorder>
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-lg mb-6 mx-auto">
                <IconFlask className="h-8 w-8" />
              </div>
              <Title order={3} className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Quality Control Process
              </Title>
              <ul className="space-y-3 text-gray-600">
                {qualityControlProcess.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <IconCheck className="h-6 w-6 text-orange-500 mr-2 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Grid.Col>
        </Grid>
      </div>

      {/* Awards and Recognition */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Title order={2} className="text-3xl font-bold text-gray-900 text-center mb-12">
            Awards & Recognition
          </Title>
          <Grid gutter="lg">
            {awards.map((award, index) => (
              <Grid.Col key={index} span={{ base: 12, md: 4 }}>
                <Card shadow="md" padding="lg" radius="md" withBorder>
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-600 rounded-full mb-4 mx-auto">
                    {award.icon}
                  </div>
                  <Title order={3} size="h4" className="text-center mb-2">
                    {award.title}
                  </Title>
                  <Text size="sm" c="dimmed" className="text-center">
                    {award.description}
                  </Text>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        </div>
      </div>

      {/* Testing Facilities */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Title order={2} className="text-3xl font-bold text-gray-900 text-center mb-12">
          Testing Facilities
        </Title>
        <Grid gutter="lg">
          {testingFacilities.map((facility, index) => (
            <Grid.Col key={index} span={{ base: 12, md: 6 }}>
              <Card shadow="md" radius="md" withBorder>
                <Card.Section>
                  <Image
                    className="h-64 w-full object-cover"
                    src={facility.image}
                    alt={facility.title}
                  />
                </Card.Section>
                <div className="p-6">
                  <Title order={3} size="h4" className="mb-4">
                    {facility.title}
                  </Title>
                  <ul className="space-y-2 text-gray-600">
                    {facility.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <IconCheck className="h-5 w-5 text-orange-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      </div>
    </div>
  );
};

export default Standards;
